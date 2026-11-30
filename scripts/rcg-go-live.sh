#!/bin/bash
# RCG Staff go-live (PLAT-595): sets the robertcgregory Vercel project's Production env in one run,
# and creates the rcg_staff database login (Part D) if it doesn't exist yet.
#
# Rob runs this once, in his own Terminal, from a fresh clone of hskrg/robertcgregory:
#   bash scripts/rcg-go-live.sh --dry-run    # the plan: names and sources only, writes nothing
#   bash scripts/rcg-go-live.sh              # do it
#
# Options:
#   --dry-run              Print the plan (names and sources, never values). No Vercel, DB or file writes.
#   --force                Overwrite variables that already exist on robertcgregory (default: skip them).
#   --reset-rcg-password   Only if the rcg_staff login already exists but RCG_DATABASE_URL is not on
#                          robertcgregory: give rcg_staff a new random password and add the URL.
#   -h, --help             This text.
#
# Safety:
# - Never prints a secret value. Values move only through shell variables, stdin pipes and files in a
#   private temp folder, which is deleted on exit (including the pulled hskrg env file).
# - Idempotent: a variable that already exists on robertcgregory Production is skipped (unless --force).
# - Writes only to robertcgregory Production, plus two variables on hskrg Production: RCG_WARP_SECRET
#   and BUFFER_API_KEY_RCG (hskrg.com still publishes the rob-referrals posts until the RCG move is done).
# - RCG_WARP_SECRET (the HSKRG -> RCG handoff secret) is generated here once and the SAME value is
#   added to robertcgregory AND hskrg. Skipped when it is on both; refused when it is on only one
#   (unless --force, which sets a new matching value on both).
# - The only database change is db/rcg_staff_role.sql (Rob approved it 11/29), run once in one
#   transaction; it is skipped when the rcg_staff role already exists.
#
# Needs: vercel (logged in), doppler (logged in; optional but preferred), psql, openssl, node.
set -euo pipefail
umask 077

SCOPE="${RCG_VERCEL_SCOPE:-robert-4220s-projects}"
TARGET_PROJECT="${RCG_VERCEL_PROJECT:-robertcgregory}"
SOURCE_PROJECT="${HSKRG_VERCEL_PROJECT:-hskrg}"
DOPPLER_PROJECT="${HSKRG_DOPPLER_PROJECT:-hskrg}"
DOPPLER_CONFIG="${HSKRG_DOPPLER_CONFIG:-prd}"
# RCG Staff owners (lib/staff/owners.ts: comma or space separated, matched lowercase). These are the
# emails RCG Staff lets in, from Google or from the HSKRG Staff warp.
OWNERS_VALUE="${RCG_STAFF_OWNERS_VALUE:-robert@hskrg.com,gregory.robert.c@gmail.com}"

DRY_RUN=0
FORCE=0
RESET_RCG_PASSWORD=0
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    --force) FORCE=1 ;;
    --reset-rcg-password) RESET_RCG_PASSWORD=1 ;;
    -h|--help) sed -n '2,/^set -euo/p' "$0" | sed '$d'; exit 0 ;;
    *) echo "Unknown option: $arg (try --help)" >&2; exit 2 ;;
  esac
done

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SQL_FILE="$REPO_ROOT/db/rcg_staff_role.sql"

TMP="$(mktemp -d "${TMPDIR:-/tmp}/rcg-go-live.XXXXXX")"
chmod 700 "$TMP"
cleanup() { rm -rf "$TMP"; }
trap cleanup EXIT
trap 'exit 130' INT TERM
mkdir -p "$TMP/work"

say() { printf '%s\n' "$*"; }
warn() { printf 'WARNING: %s\n' "$*" >&2; }
die() { printf 'STOPPED: %s\n' "$*" >&2; exit 1; }
need() { command -v "$1" >/dev/null 2>&1 || die "$1 is not installed. $2"; }

# Every vercel call runs inside the temp folder, so nothing (.vercel, .env files) lands in the repo.
vc() { (cd "$TMP/work" && vercel "$@" --scope "$SCOPE"); }

# ---------------------------------------------------------------------------------------------------
# Preflight
# ---------------------------------------------------------------------------------------------------
need vercel "Install it with: npm i -g vercel"
need node "Install Node.js first."
need openssl "It ships with macOS."
[ -f "$SQL_FILE" ] || die "Run this from a clone of hskrg/robertcgregory ($SQL_FILE is missing)."

vercel whoami >/dev/null 2>&1 || die "Vercel CLI is not logged in. Run: vercel login"

HAVE_DOPPLER=0
if command -v doppler >/dev/null 2>&1 && doppler secrets --project "$DOPPLER_PROJECT" --config "$DOPPLER_CONFIG" --only-names >/dev/null 2>&1; then
  HAVE_DOPPLER=1
else
  warn "Doppler $DOPPLER_PROJECT/$DOPPLER_CONFIG is not readable (not installed or not logged in). Using the hskrg Vercel project only."
fi

if [ "$DRY_RUN" = 1 ]; then say "DRY RUN: nothing will be written to Vercel or the database."; fi
say "Target: Vercel project $TARGET_PROJECT (Production), team $SCOPE."
say ""

# ---------------------------------------------------------------------------------------------------
# Helpers (values never reach argv or the terminal)
# ---------------------------------------------------------------------------------------------------

# env ls --json -> "NAME TYPE" lines for Production. Falls back to the plain table if --json fails.
env_names() { # $1 project, $2 out file
  local raw="$TMP/ls-$1.json"
  if vc env ls --environment production --project "$1" --json >"$raw" 2>/dev/null; then
    node -e '
      const fs = require("fs");
      const txt = fs.readFileSync(process.argv[1], "utf8");
      const start = txt.search(/[\[{]/);
      const j = JSON.parse(start >= 0 ? txt.slice(start) : "[]");
      const arr = Array.isArray(j) ? j : (j.envs || j.env || []);
      for (const e of arr) {
        const t = e.target;
        const prod = !t || (Array.isArray(t) ? t.includes("production") : t === "production");
        if (prod && e.key) console.log(e.key + " " + (e.type || ""));
      }' "$raw" >"$2" || return 1
  else
    vc env ls --environment production --project "$1" 2>/dev/null \
      | sed -nE 's/^[[:space:]]*([A-Z_][A-Z0-9_]*)[[:space:]].*$/\1 unknown/p' >"$2" || return 1
  fi
  rm -f "$raw"
}

has_name() { grep -q "^$1 " "$2" 2>/dev/null; }
is_sensitive_on() { grep -q "^$1 sensitive\$" "$2" 2>/dev/null; }

file_get() { # value of $2 from the pulled env file $1 ("" if absent or Sensitive)
  [ -f "$1" ] || return 0
  node -e '
    const fs = require("fs");
    const want = process.argv[2];
    for (const line of fs.readFileSync(process.argv[1], "utf8").split(/\r?\n/)) {
      const m = /^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/.exec(line);
      if (!m || m[1] !== want) continue;
      let v = m[2];
      if (v.length >= 2 && v[0] === "\"" && v[v.length - 1] === "\"") {
        try { v = JSON.parse(v); } catch { v = v.slice(1, -1); }
      } else if (v.length >= 2 && v[0] === "'\''" && v[v.length - 1] === "'\''") {
        v = v.slice(1, -1);
      }
      // Vercel hands back one shared placeholder for Sensitive vars on env pull (sha256 prefix
      // 3930fb, the same check as platform scripts/secrets-drift.mjs). That is not a value.
      const h = require("crypto").createHash("sha256").update(v).digest("hex");
      if (!h.startsWith("3930fb")) process.stdout.write(v);
      break;
    }' "$1" "$2" </dev/null
}
pull_get() { file_get "$TMP/hskrg.env" "$1"; }


doppler_get() {
  [ "$HAVE_DOPPLER" = 1 ] || return 0
  doppler secrets get "$1" --plain --project "$DOPPLER_PROJECT" --config "$DOPPLER_CONFIG" </dev/null 2>/dev/null || true
}

# ---------------------------------------------------------------------------------------------------
# What is already there
# ---------------------------------------------------------------------------------------------------
RCG_NAMES="$TMP/rcg-names.txt"
HSKRG_NAMES="$TMP/hskrg-names.txt"
env_names "$TARGET_PROJECT" "$RCG_NAMES" || die "Could not list env vars on Vercel project $TARGET_PROJECT (team $SCOPE)."
say "robertcgregory Production has $(wc -l <"$RCG_NAMES" | tr -d ' ') env var(s) now."
if ! env_names "$SOURCE_PROJECT" "$HSKRG_NAMES"; then
  warn "Could not list env vars on Vercel project $SOURCE_PROJECT."
  : >"$HSKRG_NAMES"
fi
if ! vc env pull "$TMP/hskrg.env" --environment production --project "$SOURCE_PROJECT" --yes >/dev/null 2>&1; then
  warn "Could not pull the $SOURCE_PROJECT Production env. Values come from Doppler only."
  rm -f "$TMP/hskrg.env"
fi

# ---------------------------------------------------------------------------------------------------
# The plan. NAME|how|sensitive
#   gen      a new random value, this project's own (openssl)
#   fixed    a non-secret value from this script
#   copy     the same value as hskrg (Doppler hskrg/prd, else the hskrg Vercel project)
#   copyopt  like copy, but if hskrg doesn't have it, it stays unset here too (Part E)
#   db       RCG_DATABASE_URL, built in Part D below
# ---------------------------------------------------------------------------------------------------
PLAN='ACCOUNT_SESSION_SECRET|gen|yes
RCG_STAFF_OWNERS|fixed|no
RCG_DATABASE_URL|db|yes
ROB_REFERRALS_SENDS_AUTHORIZED|copyopt|no
ROB_REFERRALS_WARMUP_START|copyopt|no
ROB_REFERRALS_DAILY_CAP|copyopt|no
ROB_REFERRALS_POSTAL_ADDRESS|copyopt|no
ROB_REFERRALS_SENDER_NAME|copyopt|no
HSKRG_R2_STORAGE_ACCESS_KEY_ID|copy|yes
HSKRG_R2_STORAGE_SECRET_ACCESS_KEY|copy|yes
HSKRG_R2_STORAGE_ENDPOINT|copy|no
R2_ACCOUNT_ID|copy|no
R2_BACKUP_BUCKET|copy|no'

ADDED=()
SKIPPED=()
MISSING=()
UNSET_OK=()
FAILED=()

exists_on_rcg() { has_name "$1" "$RCG_NAMES"; }

add_var() { # $1 name, $2 sensitive yes|no, $3 source label, [$4 project]; value in $VALUE
  local name="$1" sens="$2" src="$3" proj="${4:-$TARGET_PROJECT}" flag="--no-sensitive" label="$1"
  [ "$sens" = yes ] && flag="--sensitive"
  [ "$proj" = "$TARGET_PROJECT" ] || label="$name (on $proj)"
  local names="$RCG_NAMES"
  [ "$proj" = "$SOURCE_PROJECT" ] && names="$HSKRG_NAMES"
  local force_flag=()
  if has_name "$name" "$names"; then force_flag=(--force); fi
  if [ "$DRY_RUN" = 1 ]; then
    say "  would add  $label  (from $src$([ "$sens" = yes ] && echo ', Sensitive'))"
    ADDED+=("$label")
    return 0
  fi
  if printf %s "$VALUE" | vc env add "$name" --environment production --project "$proj" "$flag" \
      ${force_flag[@]+"${force_flag[@]}"} --yes >/dev/null 2>"$TMP/add-err.txt"; then
    say "  added      $label  (from $src$([ "$sens" = yes ] && echo ', Sensitive'))"
    ADDED+=("$label")
  else
    # Vercel's error text names the variable, not its value; show its first line.
    warn "vercel env add $label failed: $(head -n 1 "$TMP/add-err.txt" || true)"
    FAILED+=("$label")
  fi
  rm -f "$TMP/add-err.txt"
}

resolve_copy() { # sets VALUE and SRC for $1; empty VALUE means not found (WHY says why)
  local name="$1" d v
  d="$(doppler_get "$name")"
  v="$(pull_get "$name")"
  # A Sensitive var can't be read back; whatever env pull returned for it is not the value.
  if is_sensitive_on "$name" "$HSKRG_NAMES"; then v=""; fi
  VALUE=""; SRC=""; WHY=""
  if [ -n "$d" ] && [ -n "$v" ] && [ "$d" != "$v" ]; then
    warn "$name differs between Doppler $DOPPLER_PROJECT/$DOPPLER_CONFIG and the $SOURCE_PROJECT Vercel project. Using the $SOURCE_PROJECT Vercel value (what hskrg.com runs on)."
    VALUE="$v"; SRC="$SOURCE_PROJECT Vercel (Doppler differs)"
  elif [ -n "$d" ]; then
    VALUE="$d"; SRC="Doppler $DOPPLER_PROJECT/$DOPPLER_CONFIG"
  elif [ -n "$v" ]; then
    VALUE="$v"; SRC="$SOURCE_PROJECT Vercel"
  elif has_name "$name" "$HSKRG_NAMES"; then
    WHY="set on $SOURCE_PROJECT but Sensitive (can't be read back) and not in Doppler"
  else
    WHY="not set on $SOURCE_PROJECT or in Doppler"
  fi
}

say "Plan for $TARGET_PROJECT Production:"
NEED_DB=0
# The plan is read on fd 3 so commands inside the loop can't swallow it from stdin.
while IFS='|' read -r -u 3 NAME HOW SENS; do
  [ -n "$NAME" ] || continue
  if exists_on_rcg "$NAME" && [ "$FORCE" = 0 ]; then
    say "  skip       $NAME  (already set)"
    SKIPPED+=("$NAME")
    continue
  fi
  case "$HOW" in
    gen)
      VALUE="$(openssl rand -base64 48 | tr -d '\n')"
      add_var "$NAME" "$SENS" "new random value (openssl)"
      ;;
    fixed)
      VALUE="$OWNERS_VALUE"
      add_var "$NAME" "$SENS" "fixed: Rob's owner emails"
      ;;
    copy|copyopt)
      resolve_copy "$NAME"
      if [ -n "$VALUE" ]; then
        add_var "$NAME" "$SENS" "$SRC"
      elif [ "$HOW" = copyopt ] && ! has_name "$NAME" "$HSKRG_NAMES"; then
        say "  leave unset $NAME  (not set on $SOURCE_PROJECT either)"
        UNSET_OK+=("$NAME")
      else
        say "  MISSING    $NAME  ($WHY)"
        MISSING+=("$NAME")
      fi
      ;;
    db) NEED_DB=1 ;;
  esac
done 3<<EOF
$PLAN
EOF
VALUE=""

# ---------------------------------------------------------------------------------------------------
# RCG_WARP_SECRET (PLAT-595): one new value, the same on robertcgregory and hskrg. HSKRG's
# brand-handoff signs product=rcg with it; RCG Staff's holdco-accept verifies it.
# ---------------------------------------------------------------------------------------------------
ON_RCG=0; ON_HSKRG=0
has_name RCG_WARP_SECRET "$RCG_NAMES" && ON_RCG=1
has_name RCG_WARP_SECRET "$HSKRG_NAMES" && ON_HSKRG=1
if [ "$FORCE" = 0 ] && [ "$ON_RCG" = 1 ] && [ "$ON_HSKRG" = 1 ]; then
  say "  skip       RCG_WARP_SECRET  (already set on $TARGET_PROJECT and $SOURCE_PROJECT)"
  SKIPPED+=("RCG_WARP_SECRET")
elif [ "$FORCE" = 0 ] && [ "$ON_RCG" != "$ON_HSKRG" ]; then
  only="$TARGET_PROJECT"; [ "$ON_HSKRG" = 1 ] && only="$SOURCE_PROJECT"
  say "  MISSING    RCG_WARP_SECRET  (set on $only only, and a Sensitive value can't be read back."
  say "             Re-run with --force to set one new matching value on both projects.)"
  MISSING+=("RCG_WARP_SECRET")
else
  VALUE="$(openssl rand -base64 48 | tr -d '\n')"
  n_failed_before=${#FAILED[@]}
  add_var RCG_WARP_SECRET yes "new random value (openssl), same on both projects" "$TARGET_PROJECT"
  add_var RCG_WARP_SECRET yes "the same new value" "$SOURCE_PROJECT"
  case $(( ${#FAILED[@]} - n_failed_before )) in
    1) warn "RCG_WARP_SECRET reached only one project, so the two no longer match. Re-run with --force." ;;
    2) warn "RCG_WARP_SECRET reached neither project. Re-run the script." ;;
  esac
fi
VALUE=""

# ---------------------------------------------------------------------------------------------------
# BUFFER_API_KEY_RCG (PLAT-612): Doppler hskrg/prd only, Sensitive, on robertcgregory AND on hskrg
# (hskrg.com still publishes the rob-referrals posts until the RCG move is done).
# ---------------------------------------------------------------------------------------------------
VALUE="$(doppler_get BUFFER_API_KEY_RCG)"
for proj in "$TARGET_PROJECT" "$SOURCE_PROJECT"; do
  names="$RCG_NAMES"; [ "$proj" = "$SOURCE_PROJECT" ] && names="$HSKRG_NAMES"
  label="BUFFER_API_KEY_RCG"; [ "$proj" = "$TARGET_PROJECT" ] || label="BUFFER_API_KEY_RCG (on $proj)"
  if has_name BUFFER_API_KEY_RCG "$names" && [ "$FORCE" = 0 ]; then
    say "  skip       $label  (already set)"
    SKIPPED+=("$label")
  elif [ -z "$VALUE" ]; then
    say "  skip       $label  (not in Doppler $DOPPLER_PROJECT/$DOPPLER_CONFIG yet)"
    SKIPPED+=("$label (not in Doppler yet)")
  else
    add_var BUFFER_API_KEY_RCG yes "Doppler $DOPPLER_PROJECT/$DOPPLER_CONFIG" "$proj"
  fi
done
VALUE=""

# ---------------------------------------------------------------------------------------------------
# Part D: the rcg_staff login and RCG_DATABASE_URL
# ---------------------------------------------------------------------------------------------------
if [ "$NEED_DB" = 1 ]; then
  say ""
  say "Part D: rcg_staff database login"
  OWNER_URL="$(doppler_get DATABASE_URL)"
  OWNER_SRC="Doppler $DOPPLER_PROJECT/$DOPPLER_CONFIG"
  if [ -z "$OWNER_URL" ]; then OWNER_URL="$(pull_get DATABASE_URL)"; OWNER_SRC="$SOURCE_PROJECT Vercel"; fi
  if [ -z "$OWNER_URL" ]; then
    say "  MISSING    RCG_DATABASE_URL  (the platform DATABASE_URL is not readable from Doppler or $SOURCE_PROJECT)"
    MISSING+=("RCG_DATABASE_URL")
  else
    need psql "Install it with: brew install libpq && brew link --force libpq"
    # Owner connection as a libpq service file (no password in argv). Direct (non-pooler) host for the SQL.
    if ! DBURL="$OWNER_URL" node -e '
        const fs = require("fs");
        const u = new URL(process.env.DBURL);
        if (!/^postgres(ql)?:$/.test(u.protocol)) throw new Error("not a postgres URL");
        const db = decodeURIComponent(u.pathname.replace(/^\//, ""));
        const keep = ["sslmode", "channel_binding", "options", "connect_timeout", "sslrootcert"];
        const extra = [];
        for (const [k, v] of u.searchParams) if (keep.includes(k)) extra.push(k + "=" + v);
        if (!u.searchParams.get("sslmode")) extra.push("sslmode=require");
        const host = u.hostname.replace("-pooler.", ".");
        fs.writeFileSync(process.argv[1], [
          "[owner]", "host=" + host, "port=" + (u.port || "5432"), "dbname=" + db,
          "user=" + decodeURIComponent(u.username), "password=" + decodeURIComponent(u.password), ...extra, "",
        ].join("\n"), { mode: 0o600 });
        // Names only, for the log.
        fs.writeFileSync(process.argv[2], [db, decodeURIComponent(u.username), u.hostname.endsWith(".neon.tech") ? "neon" : "other"].join(" "));
      ' "$TMP/pg_service.conf" "$TMP/db-meta.txt" 2>/dev/null; then
      die "The platform DATABASE_URL from $OWNER_SRC is not a Postgres URL."
    fi
    read -r DB_NAME DB_USER DB_PROVIDER <"$TMP/db-meta.txt" || true
    say "  Platform database: provider $DB_PROVIDER, database $DB_NAME, login $DB_USER (from $OWNER_SRC)."
    [ "$DB_NAME" = neondb ] && [ "$DB_PROVIDER" = neon ] || warn "Expected Neon database neondb (PLAT-577 R2). Check before going on."

    pg_owner() { PGSERVICEFILE="$TMP/pg_service.conf" PGSERVICE=owner PGCONNECT_TIMEOUT=15 psql -X -q -v ON_ERROR_STOP=1 "$@"; }

    if ! ROLE_EXISTS="$(pg_owner -A -t -c "select count(*) from pg_roles where rolname = 'rcg_staff'" 2>"$TMP/psql-err.txt" | tr -d '[:space:]')"; then
      warn "Could not connect to the platform database: $(head -n 1 "$TMP/psql-err.txt")"
      ROLE_EXISTS=""
    fi
    rm -f "$TMP/psql-err.txt"

    # The new login's URL: same host, database and params as the platform URL, user rcg_staff.
    build_rcg_url() { # password in $RCG_PW -> RCG URL in $VALUE
      VALUE="$(DBURL="$OWNER_URL" PW="$RCG_PW" node -e '
        const u = new URL(process.env.DBURL);
        u.username = "rcg_staff";
        u.password = encodeURIComponent(process.env.PW);
        u.searchParams.set("sslmode", "require");
        process.stdout.write(u.toString());')"
    }
    # Proves the login works (read-only) before the URL goes to Vercel.
    check_rcg_login() {
      DBURL="$OWNER_URL" PW="$RCG_PW" node -e '
        const fs = require("fs");
        const u = new URL(process.env.DBURL);
        const db = decodeURIComponent(u.pathname.replace(/^\//, ""));
        fs.writeFileSync(process.argv[1], ["[rcg]", "host=" + u.hostname, "port=" + (u.port || "5432"), "dbname=" + db,
          "user=rcg_staff", "password=" + process.env.PW, "sslmode=require", ""].join("\n"), { mode: 0o600 });
      ' "$TMP/pg_rcg.conf"
      local who
      who="$(PGSERVICEFILE="$TMP/pg_rcg.conf" PGSERVICE=rcg PGCONNECT_TIMEOUT=15 psql -X -q -A -t -c 'select current_user' 2>/dev/null | tr -d '[:space:]' || true)"
      rm -f "$TMP/pg_rcg.conf"
      [ "$who" = rcg_staff ]
    }

    if [ -z "$ROLE_EXISTS" ]; then
      say "  MISSING    RCG_DATABASE_URL  (could not reach the platform database)"
      MISSING+=("RCG_DATABASE_URL")
    elif [ "$ROLE_EXISTS" = 0 ]; then
      if [ "$DRY_RUN" = 1 ]; then
        say "  would run  db/rcg_staff_role.sql (one transaction) with a new random rcg_staff password"
        say "  would add  RCG_DATABASE_URL  (rcg_staff on the same host and database, Sensitive)"
        ADDED+=("RCG_DATABASE_URL")
      else
        RCG_PW="$(openssl rand -hex 24)"
        say "  Running db/rcg_staff_role.sql (one transaction; any error changes nothing)..."
        # The password goes in over stdin as a psql variable, never in argv or the SQL file.
        if printf '\\set rcg_staff_password %s\n\\i %s\n' "'$RCG_PW'" "'$SQL_FILE'" | pg_owner -f - >/dev/null 2>"$TMP/psql-err.txt"; then
          say "  rcg_staff created."
          build_rcg_url
          if check_rcg_login; then say "  rcg_staff can log in."; else warn "rcg_staff was created but a test login failed. Adding the URL anyway; tell Claude."; fi
          add_var RCG_DATABASE_URL yes "Part D: new rcg_staff login on the platform database"
          case " ${FAILED[*]-} " in
            *" RCG_DATABASE_URL "*) warn "rcg_staff exists now but its URL didn't reach Vercel. Re-run with --reset-rcg-password." ;;
          esac
        else
          warn "db/rcg_staff_role.sql failed and nothing was changed: $(grep -m1 ERROR "$TMP/psql-err.txt" || head -n 1 "$TMP/psql-err.txt")"
          MISSING+=("RCG_DATABASE_URL")
        fi
        rm -f "$TMP/psql-err.txt"
        RCG_PW=""
      fi
    else
      if [ "$RESET_RCG_PASSWORD" = 1 ]; then
        if [ "$DRY_RUN" = 1 ]; then
          say "  would set  a new random rcg_staff password (role exists; --reset-rcg-password)"
          say "  would add  RCG_DATABASE_URL  (Sensitive)"
          ADDED+=("RCG_DATABASE_URL")
        else
          RCG_PW="$(openssl rand -hex 24)"
          if printf '\\set rcg_staff_password %s\nalter role rcg_staff password :%s;\n' "'$RCG_PW'" "'rcg_staff_password'" | pg_owner -f - >/dev/null 2>"$TMP/psql-err.txt"; then
            say "  rcg_staff has a new password."
            build_rcg_url
            check_rcg_login && say "  rcg_staff can log in." || warn "The rcg_staff test login failed; tell Claude."
            add_var RCG_DATABASE_URL yes "Part D: rcg_staff with a new password"
          else
            warn "Could not set the rcg_staff password: $(head -n 1 "$TMP/psql-err.txt")"
            MISSING+=("RCG_DATABASE_URL")
          fi
          rm -f "$TMP/psql-err.txt"
          RCG_PW=""
        fi
      else
        say "  MISSING    RCG_DATABASE_URL  (rcg_staff already exists, so its password is unknown here."
        say "             Re-run with --reset-rcg-password to give it a new one and add the URL.)"
        MISSING+=("RCG_DATABASE_URL")
      fi
    fi
  fi
fi
VALUE=""
OWNER_URL=""

# ---------------------------------------------------------------------------------------------------
# Summary (names only)
# ---------------------------------------------------------------------------------------------------
list() { if [ "$#" -gt 0 ]; then printf '  %s\n' "$@"; else printf '  (none)\n'; fi; }
say ""
say "================ Summary (names only) ================"
if [ "$DRY_RUN" = 1 ]; then say "Would add:"; else say "Added:"; fi
list ${ADDED[@]+"${ADDED[@]}"}
say "Skipped (already set, or not in Doppler yet where noted):"
list ${SKIPPED[@]+"${SKIPPED[@]}"}
say "Missing (not set; see the reasons above):"
list ${MISSING[@]+"${MISSING[@]}"}
if [ "${#FAILED[@]}" -gt 0 ]; then say "Failed to add:"; list "${FAILED[@]}"; fi
if [ "${#UNSET_OK[@]}" -gt 0 ]; then say "Left unset on purpose (unset on $SOURCE_PROJECT too):"; list "${UNSET_OK[@]}"; fi
say "Not needed: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET (RCG Staff is entered from HSKRG Staff),"
say "  STAFF_WARP_SECRET (fallback only; RCG_WARP_SECRET is used),"
say "  ROB_MEDIA_PUBLIC_ORIGIN and HSKRG_ORIGIN (defaults are right)."
say ""
if [ "$DRY_RUN" = 1 ]; then
  say "Dry run only. Run again without --dry-run to do it."
else
  say "Done. Tell Claude: rcg script done"
fi
