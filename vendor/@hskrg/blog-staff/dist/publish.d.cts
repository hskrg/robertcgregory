/**
 * WordPress publish fields that are pure data.
 * Callers send them only when that client documents the field.
 */
type WordpressPublishSupport = {
    /** MainWP create/edit `post_featured_image` when the client accepts it. */
    featuredImage?: boolean;
    /** MainWP `post_custom` meta when the client accepts it. */
    customMeta?: boolean;
};
type WordpressPublishInput = {
    title?: string | null;
    seoDescription?: string | null;
    featuredImage?: string | null;
};
type WordpressPublishFields = {
    post_featured_image?: string;
    post_custom?: Record<string, string>;
};
/** Featured image plus SEO title and description. Empty when the post or the client has neither. */
declare function wordpressPublishFields(input: WordpressPublishInput, support: WordpressPublishSupport): WordpressPublishFields;

export { type WordpressPublishFields, type WordpressPublishInput, type WordpressPublishSupport, wordpressPublishFields };
