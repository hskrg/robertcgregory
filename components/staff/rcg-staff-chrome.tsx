"use client";

/** Client wrapper for the shared Staff bar: supplies the current path to StaffShellChrome. */
import { useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { StaffShellChrome } from "@hskrg/staff-app/shell";
import { rcgStaffBrand } from "@/lib/staff/rcg-brand";
import type { HoldcoBrandItem } from "@/lib/staff/holdco";

/** `modules` comes from the server layout (rcgStaffModules): env-switched desks are not known in the browser. */
export function RcgStaffChrome({ person, brands, modules, banner, children }: { person: string; brands: HoldcoBrandItem[]; modules: readonly string[]; banner?: React.ReactNode; children: React.ReactNode }) {
  const brand = useMemo(() => rcgStaffBrand(modules), [modules]);
  const viewer = useMemo(() => ({ owner: true, modules }), [modules]);
  const pathname = usePathname() || "/staff";
  const search = useSearchParams()?.toString() || "";
  return (
    <StaffShellChrome
      brand={brand}
      viewer={viewer}
      pathname={pathname}
      search={search ? `?${search}` : ""}
      person={person}
      brands={brands}
      signOutHref="/api/staff/auth/sign-out"
      banner={banner}
    >
      {children}
    </StaffShellChrome>
  );
}
