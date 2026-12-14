import { createFileRoute, notFound } from "@tanstack/react-router";
import { MemberProfile } from "@/components/member-profile";
import { getMember, pageHead } from "@/lib/goly-pages";
export const Route = createFileRoute("/profile/$userId")({
  loader: ({ params }) => {
    const m = getMember(params.userId);
    if (!m) throw notFound();
    return m;
  },
  head: ({ loaderData }) =>
    pageHead(loaderData?.name ?? "الملف الشخصي", "ملف عضو جولي وغرفته الخاصة."),
  component: Profile,
});
function Profile() {
  const { userId } = Route.useParams();
  return <MemberProfile userId={userId} />;
}
