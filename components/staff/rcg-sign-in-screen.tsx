/**
 * RCG Staff sign-in (PLAT-648). One action: "Continue with HSKRG Staff", a plain link to HSKRG's
 * RCG brand handoff. No email or password form and no Google button: RCG Staff has no accounts of
 * its own, and only Rob (RCG_STAFF_OWNERS) gets a session from holdco-accept.
 */
import { SESSION_EXPIRED_MESSAGE } from '@hskrg/contracts'
import type { SignInBrandFace } from '@hskrg/sign-in'
import type { RcgSignInView } from '@/lib/staff/sign-in-copy'

export function RcgSignInScreen({ brand, view, expired = false }: { brand: SignInBrandFace; view: RcgSignInView; expired?: boolean }) {
  return (
    <main
      id="main-content"
      style={{
        minHeight: '100vh',
        background: brand.canvas,
        color: brand.ink,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
      }}
    >
      <section
        style={{
          width: '100%',
          maxWidth: 420,
          background: brand.card,
          border: `1px solid ${brand.border}`,
          borderRadius: 16,
          padding: 28,
          boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          {brand.logoUrl ? <img src={brand.logoUrl} alt="" width={36} height={36} style={{ borderRadius: 8 }} /> : null}
          <p style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: brand.accent }}>{brand.name}</p>
        </div>
        <h1 style={{ margin: '0 0 8px', fontSize: 28, lineHeight: 1.2 }}>{view.title}</h1>
        <p style={{ margin: '0 0 20px', fontSize: 14, lineHeight: 1.5, color: brand.muted }}>{view.lede}</p>
        {expired ? (
          <p role="status" style={{ fontSize: 14, margin: '0 0 12px' }}>
            {SESSION_EXPIRED_MESSAGE}
          </p>
        ) : null}
        {view.notice ? (
          <p role="status" style={{ fontSize: 14, margin: '0 0 12px' }}>
            {view.notice}
          </p>
        ) : null}
        <a
          href={view.continueHref}
          data-rcg-sign-in="hskrg-handoff"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            minHeight: 44,
            boxSizing: 'border-box',
            borderRadius: 12,
            border: `1px solid ${brand.ink}`,
            background: brand.ink,
            color: brand.card,
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          {view.continueLabel}
        </a>
      </section>
    </main>
  )
}
