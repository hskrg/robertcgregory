// src/publish.ts
function wordpressPublishFields(input, support) {
  const fields = {};
  const image = String(input.featuredImage || "").trim();
  if (support.featuredImage && image) fields.post_featured_image = image;
  if (!support.customMeta) return fields;
  const title = String(input.title || "").trim();
  const description = String(input.seoDescription || "").trim();
  const custom = {};
  if (title) {
    custom._yoast_wpseo_title = title;
    custom.rank_math_title = title;
  }
  if (description) {
    custom._yoast_wpseo_metadesc = description;
    custom.rank_math_description = description;
  }
  if (Object.keys(custom).length) fields.post_custom = custom;
  return fields;
}
export {
  wordpressPublishFields
};
