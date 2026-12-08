"use client";
import { useEffect, useState } from "react";
const answers = [
  ["How it works", "Submit a free enquiry about your treatment interest. We review each enquiry personally and respond about available next steps. We do not currently arrange referrals or send your details to Turkey."],
  ["What do you arrange?", "CareBridge does not arrange appointments, treatment or travel. Only independent authorised providers may arrange these."],
  ["Do you charge patients?", "CareBridge does not collect patient payments. Its future referral model may earn commissions from its Turkish partner."],
  ["Is Antalya available?", "No. Antalya operations and new partner applications are paused."],
  ["Privacy", "Do not share medical reports, photographs or health history. Read our privacy policy for your rights."],
];
export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-carebridge-chat", handler);
    return () => window.removeEventListener("open-carebridge-chat", handler);
  }, []);
  return <>
    <button type="button" onClick={() => setOpen(!open)} className="fixed bottom-6 right-6 z-50 rounded-full bg-slate-950 px-5 py-4 text-sm text-white shadow-xl">{open ? "Close assistant" : "Ask the assistant"}</button>
    {open && <section aria-label="Information assistant" className="fixed bottom-24 right-4 z-50 max-h-[70vh] w-[min(360px,calc(100vw-2rem))] overflow-auto rounded-3xl bg-white p-5 text-slate-900 shadow-xl">
      <h2 className="font-semibold">CareBridge information assistant</h2>
      <p className="mt-2 text-sm">Choose a general question. No personal information is collected or sent to AI.</p>
      {answers.map(([question, answer]) => <details key={question} className="mt-3 rounded-xl border p-3 text-sm"><summary className="cursor-pointer font-medium">{question}</summary><p className="mt-2">{answer}</p></details>)}
      <a href="/privacy-policy" className="mt-4 block text-sm underline">Privacy policy</a>
    </section>}
  </>;
}
