/** Dedicated tracking host per sending domain. Pure. Does not query or change DNS. */
type TrackingDnsRecord = 'CNAME' | 'A';
type StoredTrackingCheck = {
    host: string;
    record: TrackingDnsRecord;
    ok: boolean;
    checkedAt: string;
};
declare function sendingDomainOf(email: string): string;
/** Tracking host must be a subdomain of the sending domain (track.example.com for example.com). */
declare function isDedicatedTrackingHost(host: string, sendingDomain: string): boolean;
declare function parseTrackingChecks(raw: unknown): Record<string, StoredTrackingCheck>;
declare function trackingCheckFromLookup(input: {
    host: string;
    cnames: string[];
    addresses: string[];
    checkedAt: string;
}): StoredTrackingCheck;
declare function setTrackingHost(checks: Record<string, StoredTrackingCheck>, sendingDomain: string, host: string): {
    ok: true;
    checks: Record<string, StoredTrackingCheck>;
} | {
    ok: false;
    message: string;
};
/**
 * Refuse a live send until this sending domain has a tracking host and a stored
 * CNAME or A check that passed. Missing and failed checks both refuse.
 */
declare function gateOutboundLiveSend(input: {
    sendingEmail: string;
    checks: Record<string, StoredTrackingCheck | null | undefined> | null | undefined;
}): {
    ok: true;
    host: string;
} | {
    ok: false;
    message: string;
};

export { type StoredTrackingCheck as S, type TrackingDnsRecord as T, setTrackingHost as a, gateOutboundLiveSend as g, isDedicatedTrackingHost as i, parseTrackingChecks as p, sendingDomainOf as s, trackingCheckFromLookup as t };
