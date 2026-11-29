"use client";

/** Brand kit: the shared @hskrg/brand-kit Staff screen with the RCG adapter (554). */
import { useMemo } from "react";
import { BrandKitStaff } from "@hskrg/brand-kit/staff";
import { disconnectedBrandKitApi } from "@/lib/staff/disconnected-adapters";

export function RcgBrandDesk() {
  const api = useMemo(() => disconnectedBrandKitApi(), []);
  return <BrandKitStaff api={api} intro="The approved RCG kit is the voice and customer source for Social, Blog and Roles." />;
}
