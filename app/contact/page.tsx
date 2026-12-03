import Link from "next/link";
import { enquiryStorageReady } from "../lib/enquiry-storage";
import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact CareBridge Health",
  description: "Contact CareBridge Health about general enquiries, privacy requests or website feedback.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 text-slate-900 dark:text-slate-100">
      <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">CareBridge Health</p>
      <h1 className="mt-4 text-4xl font-semibold">Contact us</h1>
      <p className="mt-5 text-slate-600 dark:text-slate-300 leading-7">For general questions, privacy and data requests, or website feedback, use the contact route below. For a treatment enquiry, see our <Link className="underline" href="/#form">enquiry section</Link>.</p>
      <p className="mt-5 font-medium">Privacy and consent withdrawal by post: BetaOffice Ltd trading as CareBridge Health, 66 Paul Street, London EC2A 4NA, UK. Include your enquiry reference or original email and request type; do not include medical information.</p>
      {enquiryStorageReady() ? <ContactForm /> : <p className="mt-4">Online contact is temporarily paused. Please use the postal route above.</p>}
      <p className="mt-8 text-sm leading-6 text-slate-500">CareBridge Health is operated by BetaOffice Ltd, 66 Paul Street, London EC2A 4NA, United Kingdom. We are a commercial referral service, not a medical provider. Introductions are free for adults aged 18 and over; we receive referral commissions from our Turkish partner when referred patients purchase services. Please do not include sensitive medical information in this general contact form.</p>
    </main>
  );
}
