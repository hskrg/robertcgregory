import { StackView } from "@/components/site/views/stack-view";
import { HUB_PAGES, hubMetadata } from "@/lib/site/pages";
import { isPlatformCategory } from "@/lib/site/platforms";

export const metadata = hubMetadata(HUB_PAGES.stack);

type Props = { searchParams: Promise<{ category?: string | string[] }> };

/** robertcgregory.com/platforms (PLAT-553). The canonical is /platforms for every filter. */
export default async function StackPage({ searchParams }: Props) {
  const raw = (await searchParams).category;
  const category = isPlatformCategory(raw) ? raw : null;
  return <StackView category={category} />;
}
