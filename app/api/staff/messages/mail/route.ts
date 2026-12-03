import { NextResponse, type NextRequest } from 'next/server'
import { handleWorkspaceMail } from '@hskrg/workspace-mail/server'
import { staffApiGate } from '@/lib/staff/access'
import { rcgMailDeps } from '@/lib/staff/messages/mailbox'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 60

/** RCG Staff Messages (PLAT-851): owners only; reads and sends as Rob's mailbox, live. */
async function handle(req: NextRequest, method: 'GET' | 'POST') {
  const g = staffApiGate(req)
  if ('response' in g) return g.response
  const body = method === 'POST' ? await req.json().catch(() => ({})) : undefined
  const out = await handleWorkspaceMail(rcgMailDeps(), { method, query: Object.fromEntries(req.nextUrl.searchParams.entries()), body })
  if ('binary' in out) {
    return new NextResponse(Buffer.from(out.binary.data), {
      status: out.status,
      headers: {
        'Content-Type': out.binary.mimeType,
        'Content-Disposition': `attachment; filename="${out.binary.filename.replace(/["\r\n]/g, '')}"`,
        'Cache-Control': 'no-store',
      },
    })
  }
  return NextResponse.json(out.json, { status: out.status, headers: { 'Cache-Control': 'no-store' } })
}

export const GET = (req: NextRequest) => handle(req, 'GET')
export const POST = (req: NextRequest) => handle(req, 'POST')
