import type { NextRequest } from "next/server";
import { stubDeskApi } from "@/lib/staff/stub-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type Ctx = { params: Promise<{ stub: string[] }> };
const handle = async (req: NextRequest, ctx: Ctx) => stubDeskApi(req, (await ctx.params).stub, process.env, rcgQuery());

export const GET = handle;
export const POST = handle;
export const PATCH = handle;
export const PUT = handle;
export const DELETE = handle;
