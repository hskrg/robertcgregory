/**
 * Seals the Search Console refresh token before it is stored (PLAT-862). AES-256-GCM with a key
 * derived from RCG_SEO_TOKEN_KEY (this project's own secret, 32+ characters). Without the key
 * nothing can be sealed or opened, so Connect stays off. The token never leaves the server.
 */
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto'

type Env = Record<string, string | undefined>
const PREFIX = 'v1'

export function seoTokenKey(env: Env = process.env): Buffer | null {
  const raw = env.RCG_SEO_TOKEN_KEY?.trim() || ''
  return raw.length >= 32 ? createHash('sha256').update(`rcg-seo-token:${raw}`).digest() : null
}

export function sealSeoToken(plain: string, env: Env = process.env): string {
  const key = seoTokenKey(env)
  if (!key) throw new Error('RCG_SEO_TOKEN_KEY is not set.')
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const body = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()])
  return [PREFIX, iv.toString('base64url'), cipher.getAuthTag().toString('base64url'), body.toString('base64url')].join('.')
}

/** The token, or null when the key is missing, wrong, or the value was changed. Never throws. */
export function openSeoToken(sealed: string | null | undefined, env: Env = process.env): string | null {
  const key = seoTokenKey(env)
  const [v, iv, tag, body] = String(sealed || '').split('.')
  if (!key || v !== PREFIX || !iv || !tag || !body) return null
  try {
    const d = createDecipheriv('aes-256-gcm', key, Buffer.from(iv, 'base64url'))
    d.setAuthTag(Buffer.from(tag, 'base64url'))
    return Buffer.concat([d.update(Buffer.from(body, 'base64url')), d.final()]).toString('utf8') || null
  } catch {
    return null
  }
}
