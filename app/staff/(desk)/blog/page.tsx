import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgBlogDesk } from "@/components/staff/desks/blog-desk";

export const dynamic = "force-dynamic";

export default function BlogPage() {
  return (
    <DeskFrame deskId="blog" label="Blog" api="blog">
      <RcgBlogDesk />
    </DeskFrame>
  );
}
