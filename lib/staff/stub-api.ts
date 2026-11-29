/**
 * Desk APIs before R2 (PLAT-577): owners only (401/403 first), then 503 "Connecting soon" for a
 * known desk, 404 for anything else. Never returns rows.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { staffApiGate } from './access'
import { connectingSoonMessage, STUB_DESK_APIS } from './connecting'

type Env = Record<string, string | undefined>

export function stubDeskApi(req: NextRequest, segments: readonly string[], env: Env = process.env): NextResponse {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const label = STUB_DESK_APIS[segments[0] || '']
  if (!label) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(
    { error: connectingSoonMessage(label), connected: false },
    { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '86400' } },
  )
}
