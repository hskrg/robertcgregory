"use client";

/** Client wrapper for the shared Staff bar: supplies the current path to StaffShellChrome. */
import { usePathname, useSearchParams } from "next/navigation";
import { StaffShellChrome } from "@hskrg/staff-app/shell";
import { RCG_STAFF } from "@/lib/staff/rcg-brand";

export function RcgStaffChrome({ person, children }: { person: string; children: React.ReactNode }) {
  const pathname = usePathname() || "/staff";
  const search = useSearchParams()?.toString() || "";
  return (
    <StaffShellChrome
      brand={RCG_STAFF}
      viewer={{ owner: true }}
      pathname={pathname}
      search={search ? `?${search}` : ""}
      person={person}
      signOutHref="/api/staff/auth/sign-out"
    >
      {children}
    </StaffShellChrome>
  );
}
