import type { NextRequest } from "next/server";
import { blogGet, blogPatch, blogPost } from "@/lib/staff/blog-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** RCG Staff Blog (PLAT-551): drafts, approve and publish to robertcgregory.com/blog, and the syndication queue. */
export function GET(req: NextRequest) {
  return blogGet(req, process.env, rcgQuery());
}

export function POST(req: NextRequest) {
  return blogPost(req, process.env, rcgQuery());
}

export function PATCH(req: NextRequest) {
  return blogPatch(req, process.env, rcgQuery());
}
