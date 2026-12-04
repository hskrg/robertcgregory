import { CONNECTING_SOON_TITLE, connectingSoonMessage, READ_ONLY_TITLE, readOnlyMessage } from "@/lib/staff/connecting";

const box = {
  border: "1px solid #e2ddd3",
  borderLeft: "4px solid #b8956a",
  background: "#ffffff",
  borderRadius: 12,
  padding: "12px 16px",
  margin: "0 0 16px",
  fontSize: "0.9375rem",
  lineHeight: 1.5,
} as const;

/** Banner above a desk with no RCG data yet. */
export function ConnectingSoon({ desk }: { desk: string }) {
  return (
    <div role="status" data-connecting-soon={desk} style={box}>
      <strong>{CONNECTING_SOON_TITLE}.</strong> {connectingSoonMessage(desk)}
    </div>
  );
}

/** Banner above a desk that reads live RCG data but cannot change it yet. */
export function ReadOnly({ desk, step }: { desk: string; step: string }) {
  return (
    <div role="status" data-read-only={desk} style={box}>
      <strong>{READ_ONLY_TITLE}.</strong> {readOnlyMessage(desk, step)}
    </div>
  );
}
