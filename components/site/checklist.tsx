import type { ChecklistItem } from "@/lib/site/copy";

/** A numbered checklist where each step opens with a bold takeaway, so it scans fast (PLAT-647). */
export function Checklist({ items }: { items: readonly ChecklistItem[] }) {
  return (
    <ol className="checklist">
      {items.map((item) => (
        <li key={item.lead}>
          <strong className="checklist-lead">{item.lead}:</strong> {item.detail}
        </li>
      ))}
    </ol>
  );
}
