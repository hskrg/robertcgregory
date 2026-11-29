"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/publish.ts
var publish_exports = {};
__export(publish_exports, {
  wordpressPublishFields: () => wordpressPublishFields
});
module.exports = __toCommonJS(publish_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  wordpressPublishFields
});
