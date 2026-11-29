#!/usr/bin/env node
/**
 * Brand build gate. Fails when a vendored @hskrg package does not match the
 * version and source commit recorded by ~/hskrg `pnpm sync:brands`, or (PLAT-513)
 * when npm would have to fetch an @hskrg package from a registry. @hskrg packages
 * are not published anywhere, so that is an E404 on a production build: every
 * @hskrg dependency must resolve to a vendored copy.
 *
 * The record is vendor/hskrg-sync.json. This script does not read ~/hskrg,
 * so Vercel and Render can run it.
 *
 *   node scripts/check-hskrg-vendor.mjs
 *   node scripts/check-hskrg-vendor.mjs --root /path/to/app
 */
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Minimal semver range check for the ranges @hskrg packages use (*, x, exact, ^, ~, <, <=, >, >=, a - b, ||). */
export function satisfies(version, range) {
  const v = String(version || '').split('-')[0].split('.').map((n) => Number(n) || 0)
  const cmp = (a, b) => (a[0] - b[0]) || (a[1] - b[1]) || (a[2] - b[2])
  const parse = (t) => {
    const parts = String(t).replace(/^v/, '').split('.')
    const wild = parts.findIndex((x) => x === 'x' || x === 'X' || x === '*' || x === undefined || x === '')
    const nums = [0, 1, 2].map((i) => (parts[i] === undefined || /^[xX*]$/.test(parts[i]) ? null : Number(parts[i].split('-')[0])))
    return { nums, wild: wild >= 0 ? wild : nums.findIndex((n) => n === null) }
  }
  const one = (c) => {
    c = c.trim()
    if (!c || c === '*' || /^[xX]$/.test(c)) return true
    const m = c.match(/^(\^|~|>=|<=|>|<|=)?\s*(.+)$/)
    const op = m[1] || ''
    const { nums, wild } = parse(m[2])
    const lo = nums.map((n) => n || 0)
    if (wild === 0) return true
    if (op === '' || op === '=') {
      if (wild < 0) return cmp(v, lo) === 0
      return nums.slice(0, wild).every((n, i) => n === v[i])
    }
    if (op === '>=') return cmp(v, lo) >= 0
    if (op === '>') return cmp(v, lo) > 0
    if (op === '<=') return cmp(v, lo) <= 0
    if (op === '<') return cmp(v, lo) < 0
    if (op === '~') return cmp(v, lo) >= 0 && v[0] === lo[0] && (wild === 1 || v[1] === lo[1])
    if (op === '^') {
      if (cmp(v, lo) < 0) return false
      if (lo[0] > 0 || wild === 1) return v[0] === lo[0]
      if (lo[1] > 0 || wild === 2) return v[0] === 0 && v[1] === lo[1]
      return cmp(v, lo) === 0
    }
    return false
  }
  return String(range).split('||').some((set) => {
    const hy = set.match(/^\s*(\S+)\s+-\s+(\S+)\s*$/)
    if (hy) return one(`>=${hy[1]}`) && one(`<=${hy[2]}`)
    return set.trim().split(/\s+/).every(one)
  })
}

const DEP_FIELDS = ['dependencies', 'optionalDependencies', 'peerDependencies']

function readJson(p) {
  try { return JSON.parse(readFileSync(p, 'utf8')) } catch { return null }
}

/**
 * Every way an @hskrg package could be fetched from a registry in this app (PLAT-513). Empty = all local.
 * - the app's package.json depends on @hskrg/* by version instead of file:vendor/@hskrg/*;
 * - a vendored package depends on (or has a required peer) @hskrg/* that is not vendored at a satisfying
 *   version and installed through the app's package.json;
 * - a file: dependency points at a folder that does not exist;
 * - the lockfile resolves an @hskrg package from a URL.
 */
export function localDepProblems(appRoot) {
  const problems = []
  const app = readJson(join(appRoot, 'package.json')) || {}
  const appDeps = { ...(app.dependencies || {}), ...(app.devDependencies || {}), ...(app.optionalDependencies || {}) }
  const vendorDir = join(appRoot, 'vendor', '@hskrg')
  const vendored = {}
  if (existsSync(vendorDir)) {
    for (const name of readdirSync(vendorDir)) {
      const m = readJson(join(vendorDir, name, 'package.json'))
      if (m && m.name) vendored[m.name] = { version: m.version, dir: join(vendorDir, name), manifest: m }
    }
  }
  for (const [name, spec] of Object.entries(appDeps)) {
    if (!name.startsWith('@hskrg/')) continue
    if (!String(spec).startsWith('file:')) {
      problems.push(`package.json depends on ${name}@${spec} from a registry; use "file:vendor/${name}".`)
    } else if (!existsSync(resolve(appRoot, String(spec).slice(5)))) {
      problems.push(`package.json ${name} points at ${spec}, which does not exist.`)
    }
  }
  for (const [pkg, info] of Object.entries(vendored)) {
    const optionalPeers = info.manifest.peerDependenciesMeta || {}
    for (const field of DEP_FIELDS) {
      for (const [name, spec] of Object.entries(info.manifest[field] || {})) {
        if (!name.startsWith('@hskrg/')) continue
        if (field === 'peerDependencies' && optionalPeers[name] && optionalPeers[name].optional) continue
        if (String(spec).startsWith('file:')) {
          if (!existsSync(resolve(info.dir, String(spec).slice(5)))) problems.push(`${pkg} ${field} ${name} points at ${spec}, which does not exist.`)
          continue
        }
        const have = vendored[name]
        if (!have) problems.push(`${pkg} needs ${name}@${spec} (${field}) but ${name} is not vendored; npm would fetch it from a registry.`)
        else if (!satisfies(have.version, spec)) problems.push(`${pkg} needs ${name}@${spec} (${field}) but the vendored copy is ${have.version}; npm would fetch it from a registry.`)
        else if (!String(appDeps[name] || '').startsWith('file:')) problems.push(`${pkg} needs ${name} but package.json does not install the vendored copy (add "${name}": "file:vendor/${name}").`)
      }
    }
  }
  const lock = readJson(join(appRoot, 'package-lock.json'))
  for (const [key, entry] of Object.entries((lock && lock.packages) || {})) {
    if (/(^|\/)node_modules\/@hskrg\//.test(key) && entry && /^https?:/.test(String(entry.resolved || ''))) {
      problems.push(`package-lock.json resolves ${key.replace(/^.*node_modules\//, '')} from ${entry.resolved}; re-run npm install so it links the vendored copy.`)
    }
  }
  return problems
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
const rootFlag = process.argv.indexOf('--root')
const root = rootFlag >= 0 ? process.argv[rootFlag + 1] : process.cwd()
const stampPath = join(root, 'vendor', 'hskrg-sync.json')

function hashDir(dir) {
  const h = createHash('sha256')
  const walk = (d) => {
    for (const name of readdirSync(d).sort()) {
      const p = join(d, name)
      if (statSync(p).isDirectory()) walk(p)
      else h.update(relative(dir, p)).update(readFileSync(p))
    }
  }
  if (existsSync(dir)) walk(dir)
  return h.digest('hex')
}

function fail(message) {
  console.error(message)
  process.exit(1)
}

function main() {
  if (!existsSync(stampPath)) {
    fail(
      `Build failed. This brand has no HSKRG sync record (${stampPath}). Run pnpm sync:brands from ~/hskrg and commit vendor/hskrg-sync.json.`,
    )
  }

  let stamp
  try {
    stamp = JSON.parse(readFileSync(stampPath, 'utf8'))
  } catch (error) {
    fail(`Build failed. vendor/hskrg-sync.json is not valid JSON. ${error.message}`)
  }

  const brand = stamp.brand || 'this brand'
  const packages = stamp.packages || {}
  const names = Object.keys(packages)
  if (!names.length) fail(`Build failed. ${brand} sync record lists no packages.`)

  for (const name of names) {
    const row = packages[name]
    const short = name.replace('@hskrg/', '')
    const dir = join(root, 'vendor', '@hskrg', short)
    if (!existsSync(dir)) {
      fail(
        `${brand} build failed. ${name} is missing. Recorded HSKRG version ${row.version} from source commit ${row.sourceCommit}. Run pnpm sync:brands from ~/hskrg.`,
      )
    }
    let version = ''
    try {
      version = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).version || ''
    } catch {
      version = ''
    }
    const hash = hashDir(dir)
    const versionOk = version === row.version
    const hashOk = hash === row.hash
    const commitOk = row.sourceCommit && row.sourceCommit === stamp.sourceCommit
    if (versionOk && hashOk && commitOk) continue
    fail(
      `${brand} build failed. ${name} does not match recorded HSKRG version ${row.version} from source commit ${row.sourceCommit}. The vendored copy changed after sync. Run pnpm sync:brands from ~/hskrg and commit the vendor folder.`,
    )
  }

  const local = localDepProblems(root)
  if (local.length) {
    fail(`${brand} build failed. @hskrg packages are not published to any registry, so these would be an npm E404:\n- ${local.join('\n- ')}\nRun pnpm sync:brands from ~/hskrg, then npm install, and commit vendor/ and package-lock.json.`)
  }
  console.log(`${brand} vendor matches HSKRG ${stamp.sourceCommit.slice(0, 12)} (${names.length} packages); every @hskrg dependency is local.`)
}

if (isMain) main()
