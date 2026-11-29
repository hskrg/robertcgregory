"use client";

/** Blog: the shared @hskrg/blog-staff screen on /api/staff/blog. Posts publish to robertcgregory.com/blog (551). */
import { BlogStaff } from "@hskrg/blog-staff";

export function RcgBlogDesk() {
  return <BlogStaff endpoint="/api/staff/blog" siteHosts={["robertcgregory.com", "www.robertcgregory.com"]} />;
}
