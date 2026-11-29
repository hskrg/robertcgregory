import { MetricId, MetricDesk } from '@hskrg/contracts';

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

export { ANALYTICS_SECTIONS, CLIENT_METRIC_LABELS, DESK_PRESETS, type DeskPreset, FAMILY_LABELS, HOLDCO_PRESET, NEWSLETTER_DESK_PRESET, SECTION_IDS, SOCIAL_DESK_PRESET, type SectionId, type WorkspacePreset, type WorkspaceSection, availableSections, isSectionId, resolveSection, sectionById, sectionDefaults, sectionFamilies, sectionMetrics, workspaceHref };
