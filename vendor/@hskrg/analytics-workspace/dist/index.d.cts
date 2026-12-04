import * as react_jsx_runtime from 'react/jsx-runtime';
import { ReactNode } from 'react';
import { MetricId, MetricDef, MetricDesk } from '@hskrg/contracts';
import * as nuqs from 'nuqs';

/**
 * Pure model for the analytics workspace (PLAT-468 slice 3). No React, no fetch.
 *
 * The workspace reads only the scoped routes from slice 2:
 *   GET {endpoint}/query   ?metric&from&to&grain&groupBy&brandId&clientId&compare=prior
 *   GET {endpoint}/export  (same params, CSV; 409 until the rollups exist)
 * Authority lives on the server (requireScope + narrowScope). brandId / clientId here are only
 * filters inside the verified scope; the server narrows or refuses them, never widens.
 */

type Grain = 'day' | 'month';
type GroupBy = 'total' | 'brand' | 'client';
type ScopeLevel = 'holding' | 'brand' | 'client';
/**
 * PLAT-571: breakdown dimensions (same list and metric table as @hskrg/analytics DIMENSIONS /
 * DIMENSIONED_METRICS; parity is tested). The workspace never imports analytics runtime code.
 */
declare const DIMENSIONS: readonly ["platform", "campaign", "channel"];
type Dimension = (typeof DIMENSIONS)[number];
declare const DIMENSION_LABELS: Readonly<Record<Dimension, string>>;
declare const DIMENSIONED_METRICS: Readonly<Partial<Record<MetricId, readonly Dimension[]>>>;
/** The breakdown's dimension: the tenant drill level, or a PLAT-571 dimension. */
type BreakdownDim = 'brand' | 'client' | Dimension;
declare function isDimension(v: unknown): v is Dimension;
/** Dimensions a metric can be broken down by. Rates follow their components. */
declare function metricDimensions(id: string): readonly Dimension[];
/** Dimensions offered in the picker for the selected metrics (any metric that takes one). */
declare function dimensionChoices(metrics: readonly string[]): Dimension[];
/** One row of /api/analytics/query (RollupResultRow from @hskrg/analytics, as JSON). */
type ApiRow = {
    brandId: string;
    clientId: string;
    /** PLAT-571: set on dimension answers (dimension=platform...). */
    dimensionValue?: string;
    dimensionLabel?: string | null;
    period: string;
    metricId: string;
    value: number | null;
    nMeasured?: number;
    asOf?: string | null;
};
type ApiScope = {
    level: ScopeLevel;
    grantedLevel: ScopeLevel;
    brandId: string | null;
    clientId: string | null;
};
type QueryJson = {
    ok: boolean;
    ready?: boolean;
    error?: string;
    scope?: ApiScope;
    query?: {
        metrics: string[];
        from: string;
        to: string;
        grain: Grain;
        groupBy: GroupBy;
        dimension?: Dimension;
    };
    /** PLAT-571: false when a dimension was asked before the dimensions migration was applied. */
    dimensionsReady?: boolean;
    rows?: ApiRow[];
    priorRange?: {
        from: string;
        to: string;
    };
    prior?: ApiRow[] | null;
    /** Client display names in scope, "brand/client" -> label (slice 8). Display only. */
    labels?: Record<string, string>;
};
/** What the UI should show for one /query response. */
type QueryOutcome = {
    kind: 'ok';
    json: QueryJson & {
        ok: true;
        ready: true;
        rows: ApiRow[];
    };
} | {
    kind: 'not-ready';
    dimensions?: true;
} | {
    kind: 'forbidden';
    message: string;
} | {
    kind: 'signed-out';
    message: string;
} | {
    kind: 'bad-request';
    message: string;
} | {
    kind: 'error';
    message: string;
};
declare const NOT_READY_MESSAGE = "Analytics data builds after the first daily run";
declare function classifyResponse(status: number, json: QueryJson | null): QueryOutcome;
type WorkspaceState = {
    brandId: string | null;
    clientId: string | null;
    from: string | null;
    to: string | null;
    metric: string[] | null;
    focus: string | null;
    grain: Grain;
    compare: 'prior' | 'none';
    /** PLAT-567: section tab (?section). Optional so older callers keep compiling. */
    section?: string | null;
    /** PLAT-571: breakdown dimension (?by=platform|campaign|channel). Absent = brand / client. */
    by?: Dimension | null;
};
declare const DEFAULT_RANGE_DAYS = 28;
declare const MAX_SELECTED_METRICS = 12;
declare function isYmd(v: unknown): v is string;
/** Shape check only; the server's narrowScope is the authority. */
declare function cleanTenantId(v: string | null | undefined): string | null;
declare function ymd(d: Date): string;
declare function addDays(day: string, n: number): string;
/** Default range: the 28 days ending yesterday (UTC). The daily run writes yesterday's facts. */
declare function defaultRange(today: Date, days?: number): {
    from: string;
    to: string;
};
type RangePreset = {
    id: string;
    label: string;
    days?: number;
    mtd?: boolean;
};
declare const RANGE_PRESETS: RangePreset[];
declare function presetRange(p: RangePreset, today: Date): {
    from: string;
    to: string;
};
/** The effective (validated) state the queries use. */
type Resolved = {
    brandId: string | null;
    clientId: string | null;
    from: string;
    to: string;
    metrics: MetricId[];
    focus: MetricId;
    grain: Grain;
    compare: boolean;
    /** PLAT-571: a dimension the selected metrics take, else null (tenant breakdown). */
    by: Dimension | null;
};
declare function resolveState(s: WorkspaceState, defaults: {
    metrics: MetricId[];
    today: Date;
}): Resolved;
/**
 * Breakdown dimension (drill level). Holding view with no brand picked: one bar per brand.
 * Otherwise one bar per client of the brand in view (brand staff always see their clients).
 */
declare function breakdownDim(r: Pick<Resolved, 'brandId'> & {
    by?: Dimension | null;
}, grantedLevel: ScopeLevel | null): BreakdownDim;
/** KPI cards + trend: totals for the selected scope (brand and client both applied). */
declare function kpiQuery(r: Resolved): string;
/**
 * Breakdown (bars + table): siblings at the drill level. The client filter is NOT sent here, so
 * the picked client stays highlighted among its siblings (cross-filter highlight, Tableau style).
 */
declare function breakdownQuery(r: Resolved, dim: BreakdownDim): string;
/** CSV export of exactly what is in view (brand and client filters applied). */
declare function exportQuery(r: Resolved, dim: BreakdownDim | 'total'): string;
type TimeAgg = 'sum' | 'avg' | 'last';
/**
 * PLAT-567: rates derived from their component sums (same table as @hskrg/analytics
 * RATE_FORMULAS; parity is tested). The server derives each period's value; the workspace
 * derives the window value (KPI, breakdown, prior period) from the components' window sums.
 */
type RateFormula = {
    num: MetricId;
    den: MetricId;
    scale: number;
};
declare const RATE_FORMULAS: Readonly<Partial<Record<MetricId, RateFormula>>>;
declare function rateFormula(id: string): RateFormula | null;
/** The metrics plus any rate components they need, components after (the API reads them all). */
declare function withRateComponents(metrics: readonly string[]): string[];
declare function timeAggFor(metric: MetricId | Pick<MetricDef, 'unit' | 'window'>): TimeAgg;
/** A rate from component totals; null when either is unmeasured or the denominator is 0. */
declare function deriveRate(num: number | null | undefined, den: number | null | undefined, scale: number): number | null;
/** Combine one entity's per-period values over the range. Null = not measured; all-null stays null. */
declare function combineOverTime(points: Array<{
    period: string;
    value: number | null;
}>, agg: TimeAgg): number | null;
declare function metricDef(id: string): MetricDef | null;
declare function metricLabel(id: string): string;
/** Entity key for a row at a drill level. */
declare function entityKey(row: Pick<ApiRow, 'brandId' | 'clientId' | 'dimensionValue'>, dim: GroupBy | Dimension): string;
/** entity -> metric -> value over the range. */
declare function totalsBy(rows: ApiRow[], dim: GroupBy | Dimension): Map<string, Map<string, number | null>>;
/** Periods in [from, to] at a grain (days, or month starts). Used to align series with gaps. */
declare function periodsBetween(from: string, to: string, grain: Grain): string[];
declare function seriesFor(rows: ApiRow[], metricId: string, periods: string[]): Array<number | null>;
type Kpi = {
    metricId: MetricId;
    label: string;
    unit: MetricDef['unit'];
    value: number | null;
    prior: number | null;
    /** Fraction (0.12 = +12%); null when either side is unmeasured or prior is 0. */
    change: number | null;
    /** up = good when higher, down = good when lower, neutral = no color. */
    direction: MetricDef['direction'];
    series: Array<number | null>;
    priorSeries: Array<number | null> | null;
};
declare function changeFraction(current: number | null, prior: number | null): number | null;
declare function buildKpis(json: Pick<QueryJson, 'rows' | 'prior' | 'priorRange' | 'query'>, r: Pick<Resolved, 'metrics' | 'from' | 'to' | 'grain'>, labels?: Pick<Labeler, 'metric'>): Kpi[];
/** Green/red only when the metric has a good direction; neutral metrics stay grey. */
declare function changeTone(change: number | null, direction: MetricDef['direction']): 'good' | 'bad' | 'flat';
type BreakdownRow = {
    key: string;
    brandId: string;
    clientId: string | null;
    label: string;
    /** True when clicking drills or filters (the brand's own '' bucket cannot be picked). */
    selectable: boolean;
    values: Record<string, number | null>;
    priors: Record<string, number | null>;
};
type Labeler = {
    brand(id: string): string;
    client(brandId: string, clientId: string): string;
    /** Metric display name; defaults to the registry label (client views pass friendlier names). */
    metric?(id: string): string;
};
/** The metric's display name through the labeler, else the registry label. */
declare function labelMetric(labels: Pick<Labeler, 'metric'> | undefined, id: string): string;
/** Server labels from one or more answers, merged ("brand/client" -> label). */
declare function serverLabels(...answers: Array<Pick<QueryJson, 'labels'> | null | undefined>): Record<string, string>;
declare function buildBreakdown(json: Pick<QueryJson, 'rows' | 'prior'>, dim: BreakdownDim, metrics: string[], labels: Labeler): BreakdownRow[];
/** Bars for one metric, largest first; unmeasured rows last (they render as n/a, never 0). */
declare function sortForBars(rows: BreakdownRow[], metricId: string): BreakdownRow[];
/** Latest as-of across rows (data freshness line). */
declare function latestAsOf(rows: ApiRow[] | undefined): string | null;
declare function formatValue(v: number | null | undefined, unit: MetricDef['unit'] | undefined): string;
declare function formatChange(change: number | null): string;
declare function rangeLabel(from: string, to: string): string;
/** CSV filename the server suggests (Content-Disposition), else a safe fallback. */
declare function filenameFromDisposition(header: string | null, fallback: string): string;
/** The display name of a dimension value ("Unattributed" for the remainder the writer adds). */
declare function dimensionValueLabel(value: string, label?: string | null): string;
/**
 * PLAT-571: one row per dimension value of what is in view. Rows are not drill targets. The
 * 'unattributed' row is the part of a total no brand broke down, so the rows add up to the KPI.
 */
declare function buildDimensionBreakdown(json: Pick<QueryJson, 'rows' | 'prior'>, dim: Dimension, metrics: string[]): BreakdownRow[];
/** Header / caption word for a breakdown dimension. */
declare function breakdownNoun(dim: BreakdownDim, ownAccount?: boolean): string;

declare const workspaceParsers: {
    brandId: nuqs.SingleParserBuilder<string>;
    clientId: nuqs.SingleParserBuilder<string>;
    from: nuqs.SingleParserBuilder<string>;
    to: nuqs.SingleParserBuilder<string>;
    metric: nuqs.SingleParserBuilder<string[]>;
    focus: nuqs.SingleParserBuilder<string>;
    grain: Omit<nuqs.SingleParserBuilder<"day" | "month">, "parseServerSide"> & {
        readonly defaultValue: NonNullable<"day" | "month">;
        parseServerSide(value: string | string[] | undefined): NonNullable<"day" | "month">;
    };
    compare: Omit<nuqs.SingleParserBuilder<"prior" | "none">, "parseServerSide"> & {
        readonly defaultValue: NonNullable<"prior" | "none">;
        parseServerSide(value: string | string[] | undefined): NonNullable<"prior" | "none">;
    };
    /** PLAT-567: section tab. Validated by resolveSection, so an unknown value opens the default. */
    section: nuqs.SingleParserBuilder<string>;
    /** PLAT-571: breakdown dimension. Validated by resolveState against the selected metrics. */
    by: nuqs.SingleParserBuilder<"platform" | "campaign" | "channel">;
};
type WorkspacePatch = Partial<WorkspaceState>;
type SetWorkspace = (patch: WorkspacePatch, opts?: {
    push?: boolean;
}) => void;
/** Returns the URL state and a setter. Drill-down / drill-up use push so Back goes up a level. */
declare function useWorkspaceState(): [WorkspaceState, SetWorkspace];

type Option = {
    id: string;
    label: string;
};
type FilterBarProps = {
    r: Resolved;
    /** The level the server granted (from the response scope); null until the first answer. */
    grantedLevel: ScopeLevel | null;
    brands: Option[];
    clients: Option[];
    /**
     * PLAT-871: false for a brand that has no client accounts (RCG). The Client picker is gone and
     * the tenant breakdown is called "Totals only".
     */
    hasClients?: boolean;
    /** Metrics offered in the picker. */
    metricChoices: MetricId[];
    /** PLAT-567: the active section's metrics grouped by family. Replaces the flat list when given. */
    metricGroups?: Array<{
        id: string;
        label: string;
        metrics: MetricId[];
    }>;
    /** Active section name for the picker summary (none on Overview). */
    sectionLabel?: string;
    today: Date;
    set: SetWorkspace;
    onExport(): void;
    exportBusy: boolean;
    exportDisabled: boolean;
    /** Metric display names (defaults to the registry labels). */
    metricLabel?: (id: MetricId) => string;
};
/** Global filter bar. Every control writes the URL (nuqs), so the view is shareable. */
declare function FilterBar({ r, grantedLevel, brands, clients, metricChoices, metricGroups, sectionLabel, today, set, onExport, exportBusy, exportDisabled, metricLabel, hasClients }: FilterBarProps): react_jsx_runtime.JSX.Element;

/**
 * PLAT-567 (PLAT-468 S10): workspace sections. One page, one tab per section, replacing the flat
 * ~95-metric picker. Each section owns the metric families (contracts MetricDesk) it shows, plus
 * a few cross-family metrics (Leads/Sales pulls ads and nurture leads/conversions).
 *
 * Server-safe: data and pure functions only (no React, no 'use client'). Exported from
 * @hskrg/analytics-workspace/presets as well as the main entry.
 */

declare const SECTION_IDS: readonly ["overview", "social", "seo", "blog", "email", "outbound", "ads", "leads"];
type SectionId = (typeof SECTION_IDS)[number];
type WorkspaceSection = {
    id: SectionId;
    label: string;
    /** One line under the tabs. */
    blurb: string;
    /** Metric families (contracts MetricDesk) this section lists. Overview lists every family. */
    families: readonly MetricDesk[];
    /** Metrics from other families that also belong here. */
    extra: readonly MetricId[];
    /** KPI strip when the section opens with no ?metric. Overview uses the host's own default. */
    defaultMetrics: readonly MetricId[];
    /** Chart metric when the section opens. */
    focus: MetricId;
};
/** Display order of the families inside a section's picker. */
declare const FAMILY_LABELS: Readonly<Record<MetricDesk, string>>;
declare const ANALYTICS_SECTIONS: readonly WorkspaceSection[];
declare function isSectionId(v: unknown): v is SectionId;
declare function sectionById(id: SectionId): WorkspaceSection;
/** Metrics a section lists, in registry order, limited to the host's choices. */
declare function sectionMetrics(section: WorkspaceSection, choices?: readonly MetricId[]): MetricId[];
/** A section's metrics grouped by family, for the picker. Families in FAMILY_LABELS order. */
declare function sectionFamilies(section: WorkspaceSection, choices?: readonly MetricId[]): Array<{
    family: MetricDesk;
    label: string;
    metrics: MetricId[];
}>;
/** Sections with at least one metric the host offers (Overview always). */
declare function availableSections(choices?: readonly MetricId[], only?: readonly SectionId[]): WorkspaceSection[];
/**
 * The section's opening KPI strip, limited to the host's choices. Overview uses the host's own
 * default (each brand keeps its headline set). A section whose defaults the host doesn't offer
 * falls back to its first metrics.
 */
declare function sectionDefaults(section: WorkspaceSection, choices?: readonly MetricId[], overviewDefault?: readonly MetricId[], max?: number): {
    metrics: MetricId[];
    focus: MetricId | null;
};
/**
 * Which section a URL opens on. An explicit ?section wins when available. A link without one
 * (the desk links from slice 9, ?metric=...) opens the first section that lists every linked
 * metric, else Overview.
 */
declare function resolveSection(raw: string | null | undefined, metrics: readonly string[] | null | undefined, available: readonly WorkspaceSection[], fallback?: SectionId): SectionId;

type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;
/**
 * PLAT-562: what the host's detail tables need to follow the workspace filters. URL filters only:
 * the host's own route derives the scope from its session, as the query routes do.
 */
type DetailContext = {
    section: SectionId;
    from: string;
    to: string;
    brandId: string | null;
    clientId: string | null;
    /** The level the server granted (null until the first answer). */
    grantedLevel: ScopeLevel | null;
};
type AnalyticsWorkspaceProps = {
    title?: string;
    subtitle?: string;
    /** Base of the scoped routes; `${endpoint}/query` and `${endpoint}/export`. */
    endpoint?: string;
    /** KPI metrics when the URL has no ?metric. */
    defaultMetrics: MetricId[];
    /** Metrics offered in the picker (defaults to the whole registry). */
    metricChoices?: MetricId[];
    /**
     * PLAT-567: section tabs to show (Overview is always on). Defaults to every section that has
     * at least one metric in metricChoices. defaultMetrics is the Overview strip.
     */
    sections?: SectionId[];
    /** Section the page opens on when the URL has no ?section or ?metric. Defaults to overview. */
    defaultSection?: SectionId;
    /**
     * PLAT-562: host detail tables (per-post, per-campaign, per-video...) under the active section.
     * Return null for sections without one. The host reads its own scoped route; see DetailTable.
     */
    renderDetail?: (ctx: DetailContext) => ReactNode;
    /** Brand ids and display names for the brand selector and labels. */
    brands?: Option[];
    /**
     * Fallback client names when the server has none yet. The server's labels (from each brand's
     * own data via the daily job, slice 8) win; then this; then the raw id.
     */
    clientLabel?: (brandId: string, clientId: string) => string | undefined;
    /** Metric display names, e.g. CLIENT_METRIC_LABELS on a client view. */
    metricLabels?: Readonly<Partial<Record<MetricId, string>>>;
    /**
     * The scope level this host expects (holding on HSKRG Staff). Lets the breakdown load in
     * parallel; the server's answer always wins and nothing is widened by it.
     */
    expectedLevel?: ScopeLevel;
    /**
     * PLAT-871: false for a brand that has no client accounts (RCG: brand-level facts only).
     * Nothing about clients is rendered or asked for: no Client picker, no by-client bars or table,
     * no drill-down, ?clientId in the URL is ignored, and the routes are never sent clientId or
     * groupBy=client. A dimension breakdown (platform, campaign, channel) still works. Default true.
     */
    clients?: boolean;
    /** Injected for previews and tests; defaults to window.fetch (same-origin cookies). */
    fetcher?: Fetcher;
    /** "Today" for the default range; injected for previews and tests. */
    now?: Date;
};
/**
 * The analytics workspace. Reads only the scoped routes (GET {endpoint}/query and /export);
 * it never talks to a database. Filters live in the URL via nuqs, so the host must mount a
 * nuqs adapter above it.
 */
declare function AnalyticsWorkspace({ title, subtitle, endpoint, defaultMetrics, metricChoices, sections, defaultSection, renderDetail, brands, clientLabel, metricLabels, expectedLevel, clients: hasClients, fetcher, now, }: AnalyticsWorkspaceProps): react_jsx_runtime.JSX.Element;

type DetailFormat = 'text' | 'count' | 'usd' | 'ratio' | 'pct' | 'date' | 'link';
type DetailColumn = {
    key: string;
    label: string;
    format?: DetailFormat;
    /** For 'link' columns: the row key holding the URL (the column key holds the text). */
    hrefKey?: string;
};
type DetailRow = Record<string, string | number | null | undefined>;
type DetailTableProps = {
    title: string;
    /** One line under the title (source, window). */
    note?: string | null;
    columns: DetailColumn[];
    rows: DetailRow[] | null;
    /** Shown instead of the table when the host could not load its rows. */
    error?: string | null;
    empty?: string;
    /** Initial sort column (descending). */
    sortKey?: string;
    /** Show at most this many rows (the rest are summarized). */
    limit?: number;
};
declare function formatDetail(v: DetailRow[string], format?: DetailFormat): string;
/** Sort rows by a column; unmeasured values always last. Pure, exported for tests. */
declare function sortDetailRows(rows: DetailRow[], key: string, desc: boolean): DetailRow[];
declare function DetailTable({ title, note, columns, rows, error, empty, sortKey, limit }: DetailTableProps): react_jsx_runtime.JSX.Element;

type WorkspaceViewProps = {
    title: string;
    subtitle?: string;
    r: Resolved;
    dim: BreakdownDim;
    /** null while loading. */
    kpi: QueryOutcome | null;
    breakdown: QueryOutcome | null;
    labels: Labeler;
    brands: Option[];
    metricChoices: MetricId[];
    /** PLAT-567: the active section's metrics grouped by family (the picker). */
    metricGroups?: Array<{
        id: string;
        label: string;
        metrics: MetricId[];
    }>;
    /** Section tabs (one page). Hidden when there is only one. */
    sections?: Array<{
        id: string;
        label: string;
    }>;
    section?: {
        id: string;
        label: string;
        blurb: string;
    };
    onSection?(id: string): void;
    /** PLAT-562: the host's detail tables for the active section, under the workspace. */
    detail?: ReactNode;
    today: Date;
    set: SetWorkspace;
    onExport(): void;
    exportBusy: boolean;
    /** Live message after an export attempt (e.g. not ready yet). */
    exportMessage: string | null;
    /**
     * PLAT-871: false for a brand with no client accounts (RCG). No Client picker, no bars or table
     * by client, no drill-down, and no "client" wording anywhere; a breakdown shows only for a
     * dimension (platform, campaign, channel). Defaults to true.
     */
    hasClients?: boolean;
};
declare function EmptyState({ title, body, action }: {
    title: string;
    body?: string;
    action?: {
        label: string;
        onClick(): void;
    };
}): react_jsx_runtime.JSX.Element;
/** Presentational workspace: everything is derived from the two scoped query answers. */
declare function WorkspaceView(p: WorkspaceViewProps): react_jsx_runtime.JSX.Element;

/** KPI summary cards with period-over-period change (compare=prior). Null renders n/a, never 0. */
declare function KpiCards({ kpis, compare, focus, onFocus }: {
    kpis: Kpi[];
    compare: boolean;
    focus: string;
    onFocus?: (metricId: string) => void;
}): react_jsx_runtime.JSX.Element;

type BreakdownBarsProps = {
    rows: BreakdownRow[];
    metricId: string;
    /** Key of the picked bar (cross-filter highlight); others dim. */
    selectedKey: string | null;
    compare: boolean;
    /** 'brand' bars drill into that brand's clients; 'client' bars filter to that client. */
    dim: BreakdownDim;
    onSelect(row: BreakdownRow): void;
    title: string;
    /** Hint under the title; null hides it (a client's own view has nothing to pick). */
    hint?: string | null;
};
/**
 * Drillable horizontal bar chart. Each bar is a real button (keyboard and screen-reader
 * friendly, aria-pressed for the cross-filter). Prior period is a dark tick on the track.
 * Unmeasured rows show n/a with no bar, never a zero-length "0".
 */
declare function BreakdownBars({ rows, metricId, selectedKey, compare, dim, onSelect, title, hint: hintOverride }: BreakdownBarsProps): react_jsx_runtime.JSX.Element;

type BreakdownTableProps = {
    rows: BreakdownRow[];
    metrics: string[];
    compare: boolean;
    selectedKey: string | null;
    dim: BreakdownDim;
    onSelect(row: BreakdownRow): void;
    caption: string;
    /** Metric display names (defaults to the registry labels). */
    metricLabel?: (id: string) => string;
};
/** Sortable breakdown grid (TanStack Table, headless). One row per brand or client, one column per metric. */
declare function BreakdownTable({ rows, metrics, compare, selectedKey, dim, onSelect, caption, metricLabel: nameOf }: BreakdownTableProps): react_jsx_runtime.JSX.Element;

/**
 * Plain-language metric names for client views (a brand's client admin, slice 8). Display only:
 * the metric ids, values and roll-up rules are unchanged. Metrics not listed keep the registry label.
 */
declare const CLIENT_METRIC_LABELS: Readonly<Partial<Record<MetricId, string>>>;
type WorkspacePreset = {
    id: string;
    title: string;
    subtitle?: string;
    defaultMetrics: MetricId[];
};
/**
 * HSKRG holdco rollup (hskrg.com/staff?view=analytics). The KPI strip from docs/analytics/SPEC.md
 * section 4, using metric ids the fleet-metrics-daily job writes today.
 */
declare const HOLDCO_PRESET: WorkspacePreset;
/**
 * PLAT-468 slice 9: desk presets. The old per-desk analytics tabs (Social, Newsletter) are gone;
 * each desk's Analytics link opens the workspace with its own metric set and chart metric
 * (`focus`). The breakdown dimension follows the viewer's scope as usual (brands on the holdco,
 * clients inside a brand, the client's own account for a client). Metric ids only: values and
 * roll-up rules stay in @hskrg/analytics.
 */
type DeskPreset = WorkspacePreset & {
    focus: MetricId;
};
declare const SOCIAL_DESK_PRESET: DeskPreset;
declare const NEWSLETTER_DESK_PRESET: DeskPreset;
declare const DESK_PRESETS: Readonly<Record<string, DeskPreset>>;
/**
 * A link into the host's workspace page with a desk preset: `${base}?metric=a,b&focus=a`, plus
 * brandId / clientId when given. These are URL filters only; the page's scoped routes still
 * narrow them inside the viewer's verified scope, so a link never widens what anyone can see.
 * `metrics` limits the preset (for example to a client view's metric choices); ids that are
 * not in the preset are ignored. Unsafe tenant ids are dropped.
 */
declare function workspaceHref(base: string, preset: Pick<DeskPreset, 'defaultMetrics' | 'focus'>, opts?: {
    brandId?: string | null;
    clientId?: string | null;
    metrics?: readonly string[];
    section?: string | null;
}): string;

export { ANALYTICS_SECTIONS, AnalyticsWorkspace, type AnalyticsWorkspaceProps, type ApiRow, type ApiScope, BreakdownBars, type BreakdownBarsProps, type BreakdownDim, type BreakdownRow, BreakdownTable, type BreakdownTableProps, CLIENT_METRIC_LABELS, DEFAULT_RANGE_DAYS, DESK_PRESETS, DIMENSIONED_METRICS, DIMENSIONS, DIMENSION_LABELS, type DeskPreset, type DetailColumn, type DetailContext, type DetailFormat, type DetailRow, DetailTable, type DetailTableProps, type Dimension, EmptyState, FAMILY_LABELS, type Fetcher, FilterBar, type FilterBarProps, type Grain, type GroupBy, HOLDCO_PRESET, type Kpi, KpiCards, type Labeler, MAX_SELECTED_METRICS, NEWSLETTER_DESK_PRESET, NOT_READY_MESSAGE, type Option, type QueryJson, type QueryOutcome, RANGE_PRESETS, RATE_FORMULAS, type RangePreset, type RateFormula, type Resolved, SECTION_IDS, SOCIAL_DESK_PRESET, type ScopeLevel, type SectionId, type SetWorkspace, type TimeAgg, type WorkspacePatch, type WorkspacePreset, type WorkspaceSection, type WorkspaceState, WorkspaceView, type WorkspaceViewProps, addDays, availableSections, breakdownDim, breakdownNoun, breakdownQuery, buildBreakdown, buildDimensionBreakdown, buildKpis, changeFraction, changeTone, classifyResponse, cleanTenantId, combineOverTime, defaultRange, deriveRate, dimensionChoices, dimensionValueLabel, entityKey, exportQuery, filenameFromDisposition, formatChange, formatDetail, formatValue, isDimension, isSectionId, isYmd, kpiQuery, labelMetric, latestAsOf, metricDef, metricDimensions, metricLabel, periodsBetween, presetRange, rangeLabel, rateFormula, resolveSection, resolveState, sectionById, sectionDefaults, sectionFamilies, sectionMetrics, seriesFor, serverLabels, sortDetailRows, sortForBars, timeAggFor, totalsBy, useWorkspaceState, withRateComponents, workspaceHref, workspaceParsers, ymd };
