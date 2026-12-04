import { redirect } from "next/navigation";

/** Legacy path, like the other brands: Newsletter is Nurture sequences. */
export default function NewsletterLegacyRedirect() {
  redirect("/staff/nurture-sequences");
}
