import type { MetadataRoute } from "next";
import { rcgRobots } from "@/lib/site/seo";

/** PLAT-649: the shared @hskrg/seo marketing robots (AI search bots allowed; /staff, /api and /go/ closed). */
export default function robots(): MetadataRoute.Robots {
  return rcgRobots();
}
