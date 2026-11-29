"use client";

/** Client wrapper for the shared Staff bar: supplies the current path to StaffShellChrome. */
import { usePathname, useSearchParams } from "next/navigation";
import { StaffShellChrome } from "@hskrg/staff-app/shell";
import { RCG_STAFF, RCG_VIEWER } from "@/lib/staff/rcg-brand";
import type { HoldcoBrandItem } from "@/lib/staff/holdco";

export function RcgStaffChrome({ person, brands, children }: { person: string; brands: HoldcoBrandItem[]; children: React.ReactNode }) {
  const pathname = usePathname() || "/staff";
  const search = useSearchParams()?.toString() || "";
  return (
    <StaffShellChrome
      brand={RCG_STAFF}
      viewer={RCG_VIEWER}
      pathname={pathname}
      search={search ? `?${search}` : ""}
      person={person}
      brands={brands}
      signOutHref="/api/staff/auth/sign-out"
    >
      {children}
    </StaffShellChrome>
  );
}
