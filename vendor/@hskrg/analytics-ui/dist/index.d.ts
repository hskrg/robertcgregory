import * as react_jsx_runtime from 'react/jsx-runtime';

/** Mirrors the MetricCell contract: a null value is "n/a" with a reason, never 0. */
type MetricCell = {
    value: number | null;
    status?: 'ok' | 'stale' | 'na';
    reason?: string;
};

type Num = number | null | undefined;
declare const isNum: (v: Num) => v is number;
/** Linear map from domain to range. A zero-width domain maps to the range midpoint. */
declare function linearScale(d0: number, d1: number, r0: number, r1: number): (v: number) => number;
/** Min/max of the finite values, or null when there are none. */
declare function extent(values: Num[]): [number, number] | null;
/** Round the domain out to "nice" ticks. */
declare function niceDomain(lo: number, hi: number, count?: number): {
    min: number;
    max: number;
    ticks: number[];
};
/** Delta as a fraction of prior. Null when either side is missing or prior is 0. */
declare function deltaPct(current: Num, prior: Num): number | null;
/** SVG path for a line; null values break the line into segments. */
declare function linePath(values: Num[], x: (i: number) => number, y: (v: number) => number): string;
/** Closed area path under the line, one polygon per contiguous run of values. */
declare function areaPath(values: Num[], x: (i: number) => number, y: (v: number) => number, base: number): string;
/** Index of the nearest point to a pixel x within [x0, x1] for n points. */
declare function nearestIndex(px: number, x0: number, x1: number, n: number): number;
/** Shared y-domain across series, or one per series when independent. */
declare function seriesDomains(series: Num[][], shared: boolean): ([number, number] | null)[];
/** 0..1 intensity of value within [min,max]; null when value missing. */
declare function intensity(v: Num, min: number, max: number): number | null;
/** Signed -1..1 tint for a delta, clamped at +-cap. */
declare function deltaTint(delta: Num, cap?: number): number | null;
/** 0..1 tint for actual as a share of target. */
declare function targetTint(actual: Num, target: Num): number | null;
/** Funnel steps with conversion vs previous step and vs first step. A null step breaks conversion. */
declare function funnelSteps(steps: {
    label: string;
    value: Num;
}[]): {
    label: string;
    value: number | null;
    stepRate: number | null;
    totalRate: number | null;
    width: number;
}[];
/** Lay out ISO dates (YYYY-MM-DD) into week columns, Sunday-first rows 0..6. */
declare function calendarLayout(days: {
    date: string;
    value: Num;
}[]): {
    cells: {
        date: string;
        value: number | null;
        col: number;
        row: number;
    }[];
    cols: number;
};
declare function formatNum(v: Num, opts?: {
    pct?: boolean;
}): string;

type KpiTileProps = {
    label: string;
    metric: MetricCell;
    prior?: Num;
    series?: Num[];
    pct?: boolean;
    /** True when a lower number is better (cost, churn), flips delta color. */
    lowerIsBetter?: boolean;
    className?: string;
};
declare function KpiTile({ label, metric, prior, series, pct, lowerIsBetter, className }: KpiTileProps): react_jsx_runtime.JSX.Element;

type SparklineProps = {
    values: Num[];
    label: string;
    width?: number;
    height?: number;
    /** Share a y-domain across several sparklines. */
    domain?: [number, number] | null;
    color?: string;
    /** Shown instead of a line when no finite values exist. */
    emptyReason?: string;
    className?: string;
};
declare function Sparkline({ values, label, width, height, domain, color, emptyReason, className }: SparklineProps): react_jsx_runtime.JSX.Element;

type SmallMultiplesProps = {
    series: {
        label: string;
        values: Num[];
        reason?: string;
    }[];
    /** Shared y-axis across panels (default) or independent per panel. */
    sharedY?: boolean;
    className?: string;
};
declare function SmallMultiples({ series, sharedY, className }: SmallMultiplesProps): react_jsx_runtime.JSX.Element;

type LineSeries = {
    label: string;
    values: Num[];
    /** Prior-period values drawn as a dashed ghost line. */
    prior?: Num[];
    color?: string;
};
type LineAreaProps = {
    series: LineSeries[];
    xLabels: string[];
    label: string;
    area?: boolean;
    width?: number;
    height?: number;
    className?: string;
};
declare function LineArea({ series, xLabels, label, area, width, height, className }: LineAreaProps): react_jsx_runtime.JSX.Element;

type HighlightRow = {
    label: string;
    cells: (MetricCell & {
        prior?: number | null;
        target?: number | null;
    })[];
};
type HighlightTableProps = {
    columns: string[];
    rows: HighlightRow[];
    /** Tint cells by change vs prior, or by share of target. */
    tint?: 'delta' | 'target';
    /** Draw a proportional bar behind each value. */
    bars?: boolean;
    label: string;
    className?: string;
};
declare function HighlightTable({ columns, rows, tint, bars, label, className }: HighlightTableProps): react_jsx_runtime.JSX.Element;

type BulletProps = {
    label: string;
    actual: number | null;
    target: number | null;
    reason?: string;
    width?: number;
    className?: string;
};
declare function Bullet({ label, actual, target, reason, width, className }: BulletProps): react_jsx_runtime.JSX.Element;

type FunnelProps = {
    steps: {
        label: string;
        value: Num;
        reason?: string;
    }[];
    label: string;
    className?: string;
};
declare function Funnel({ steps, label, className }: FunnelProps): react_jsx_runtime.JSX.Element;

type CalendarHeatProps = {
    days: {
        date: string;
        value: Num;
    }[];
    label: string;
    cell?: number;
    className?: string;
};
declare function CalendarHeat({ days, label, cell, className }: CalendarHeatProps): react_jsx_runtime.JSX.Element;

type DataHealthSource = {
    name: string;
    status: 'ok' | 'stale' | 'na';
    /** ISO timestamp of last successful sync. */
    asOf?: string | null;
    reason?: string;
};
declare function DataHealthFooter({ sources, className }: {
    sources: DataHealthSource[];
    className?: string;
}): react_jsx_runtime.JSX.Element;

export { Bullet, type BulletProps, CalendarHeat, type CalendarHeatProps, DataHealthFooter, type DataHealthSource, Funnel, type FunnelProps, type HighlightRow, HighlightTable, type HighlightTableProps, KpiTile, type KpiTileProps, LineArea, type LineAreaProps, type LineSeries, type MetricCell, type Num, SmallMultiples, type SmallMultiplesProps, Sparkline, type SparklineProps, areaPath, calendarLayout, deltaPct, deltaTint, extent, formatNum, funnelSteps, intensity, isNum, linePath, linearScale, nearestIndex, niceDomain, seriesDomains, targetTint };
