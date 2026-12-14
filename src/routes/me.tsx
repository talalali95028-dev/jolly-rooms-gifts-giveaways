import { createFileRoute } from "@tanstack/react-router";
import { MemberProfile } from "@/components/member-profile";
import { pageHead } from "@/lib/goly-pages";
export const Route = createFileRoute("/me")({
  head: () => pageHead("ملفي الشخصي", "ملفك الشخصي وغرفتك الخاصة في جولي."),
  component: () => <MemberProfile userId="me" />,
});
