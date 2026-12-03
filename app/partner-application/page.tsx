import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Partner Application",
  description:
    "New CareBridge Health partnership applications are temporarily closed.",
  alternates: {
    canonical: "/partner-application",
  },
  robots: { index: false, follow: true },
};

export default function PartnerApplicationPage() {
  redirect("/contact");
}
