import { a as SocialGateSubject, S as SocialPublishPass, c as SocialMediaFetch } from './publish-gate-DBd70q-A.cjs';
import './checks-CPIFZCvm.cjs';

/** The bytes a test media URL "contains" (staff-video/unapproved and approved are the same file). */
declare function testMediaBytes(url: string): Uint8Array;
/** Serves testMediaBytes for any URL (the send-time content check in tests). */
declare const testMediaFetch: SocialMediaFetch;
/** Every required check id in the social registry (a record that measured them all). */
declare function allRequiredCheckIds(): string[];
declare function gatePassedMeta(post: SocialGateSubject, extra?: Record<string, unknown>, results?: readonly string[]): Record<string, unknown>;
/** The post with gate-passing ai_meta. */
declare function gateApproved<T extends SocialGateSubject>(post: T, extra?: Record<string, unknown>): T;
/**
 * Rob 12/6: a multi-network row's ai_meta with every network version given stamped (its own
 * preflight, results and approval under ai_meta.networkVersions[channel]).
 */
declare function gateApprovedNetworks(aiMeta: Record<string, unknown> | null | undefined, versions: readonly SocialGateSubject[]): Record<string, unknown>;
/** A real, content-verified gate pass for one Buffer payload (approved post carrying exactly that text and media). */
declare function passForPayload(channel: string, input: {
    text: string;
    asset?: {
        image?: {
            url: string;
        };
        video?: {
            url: string;
        };
    };
}): SocialPublishPass;
/** A Gemini final QA stand-in that always passes (tests of other parts; never a network call). */
declare const passingFinalQa: () => Promise<{
    status: "passed";
    failures: never[];
    model: string;
    at: string;
}>;
/** The pixel size a post's channel takes (what measuredFacts reports for its first image). */
declare function passingImageSize(channel?: string | null, linkUrl?: string | null): {
    width: number;
    height: number;
};
/**
 * Every fact the required checks read, measured as a pass (tests of other parts: the store's
 * preflightFacts option). Media answer 200 with the right type, sizes are to spec, the image matches,
 * no shake, framed, a small thumbnail, Short timing in band (90 words in 33 s: 2.73 words a second,
 * inside the 2.5 to 3.0 short-form band), a voiceover, and no queued caption to collide with.
 */
declare function measuredFacts(post: {
    imageUrls?: readonly string[] | null;
    videoUrl?: string | null;
    channel?: string | null;
    linkUrl?: string | null;
}): Record<string, unknown>;
/** ai_meta stamps a compliant AF-standard Short render carries (PLAT-866 checks). */
declare const AF_SHORT_STAMPS: Record<string, unknown>;
/**
 * Tests of other parts: preflightSocialPost with every required fact measured as a pass unless the
 * test gives its own facts (they win). Wrap the real function: `const preflightSocialPost = withMeasuredFacts(real)`.
 */
declare function withMeasuredFacts<O extends {
    post: {
        imageUrls?: readonly string[] | null;
        videoUrl?: string | null;
        channel?: string | null;
        linkUrl?: string | null;
    };
    facts?: object;
    gatherFacts?: (p: never) => Promise<object>;
}, R>(fn: (o: O) => Promise<R>): (o: O) => Promise<R>;
/**
 * Tests of other parts (PLAT-927 D1): brand names are required brand-kit config, so a fixture
 * brand names one word of its own caption.
 */
declare function seoBrandFor(caption: string | null | undefined, title?: string): {
    brandNames: string[];
    palette: string[];
};
/** A writer-researched keyword for a fixture: a word of its caption that sits in the first 100 characters. */
declare function testKeywordFor(caption: string | null | undefined): Record<string, unknown>;
/** The post with a writer keyword (its caption's first word) unless it already has one. */
declare function withTestKeyword<P>(post: P): P;

export { AF_SHORT_STAMPS, allRequiredCheckIds, gateApproved, gateApprovedNetworks, gatePassedMeta, measuredFacts, passForPayload, passingFinalQa, passingImageSize, seoBrandFor, testKeywordFor, testMediaBytes, testMediaFetch, withMeasuredFacts, withTestKeyword };
