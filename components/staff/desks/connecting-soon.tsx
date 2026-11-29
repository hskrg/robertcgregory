import { CONNECTING_SOON_TITLE, connectingSoonMessage } from "@/lib/staff/connecting";

/** Banner above a desk that is mounted but not connected to RCG data yet. */
export function ConnectingSoon({ desk }: { desk: string }) {
  return (
    <div
      role="status"
      data-connecting-soon={desk}
      style={{
        border: "1px solid #e2ddd3",
        borderLeft: "4px solid #b8956a",
        background: "#ffffff",
        borderRadius: 12,
        padding: "12px 16px",
        margin: "0 0 16px",
        fontSize: 15,
        lineHeight: 1.5,
      }}
    >
      <strong>{CONNECTING_SOON_TITLE}.</strong> {connectingSoonMessage(desk)}
    </div>
  );
}
