import type { Metadata } from "next";

/** RCG Staff is private: never indexed, never in the sitemap. */
export const metadata: Metadata = {
  title: "RCG Staff",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return children;
}
