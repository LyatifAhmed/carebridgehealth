import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/how-treatment-in-turkey-works" },
  title: "How Treatment in Turkey Works | CareBridge Health",
  description:
    "Learn how CareBridge Health supports international patients exploring treatment in Turkey through independent clinics and local healthcare partners, with UK-based referral.",
};

export default function HealthTourismAuthorisationPage() {
  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
            Patient guidance & coordination
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
            How treatment in Turkey works with CareBridge Health
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-700">
            CareBridge Health is a UK-based referral and information
            service for international patients, including those based in the USA, UK, Canada and Europe. We do not operate clinics, provide medical treatment, or
            present ourselves as a healthcare provider.
          </p>

          <p className="mt-4 text-lg leading-8 text-slate-700">
            We introduce adults aged 18 and over to our Turkish medical tourism partner in Istanbul. Introductions are free; CareBridge receives referral commissions when referred patients purchase services. That partner coordinates appointments within its own healthcare network.
            Treatment decisions, clinical assessments, licences, authorisations,
            and medical responsibilities belong to the relevant healthcare
            providers.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/treatment-in-turkey"
              className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Explore treatment in Turkey
            </Link>

            <Link
              href="/about"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-500"
            >
              About CareBridge Health
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "UK-based guidance",
              text: "We help patients understand the process, prepare better questions, and avoid making rushed decisions before travelling abroad.",
            },
            {
              title: "Independent providers",
              text: "Medical treatment is provided by independent healthcare professionals and clinics in Turkey, not by CareBridge Health.",
            },
            {
              title: "Optional travel arrangements",
              text: "Our local partner can arrange flight tickets, accommodation and airport transfers on request, subject to availability and a separate quote. Patients can also arrange travel independently.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-slate-950">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">
              Our role in the process
            </h2>

            <div className="mt-6 space-y-5 text-slate-700">
              <p>
                CareBridge Health helps patients explore treatment options,
                understand what questions to ask, and request an introduction to our Turkish partner. We do not independently verify unrelated clinics.
              </p>

              <p>
                We handle initial enquiries and introductions only. The Turkish partner coordinates medical appointments and optional travel services. Our introduction service is free to patients. We receive a referral commission from our Turkish medical tourism partner based on the value of services purchased by referred patients. We do not collect patient payments. We do not diagnose, prescribe, perform procedures, or
                guarantee treatment outcomes.
              </p>

              <p>
                Patients should always make final medical decisions directly
                with treating healthcare professionals after proper assessment,
                informed consent, and review of the relevant risks.
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-sm">
            <h2 className="text-2xl font-semibold">
              Treatments currently supported
            </h2>

            <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-200">
              <li><Link href="/hair-transplant-turkey" className="hover:underline">Hair transplant in Turkey</Link></li>
              <li><Link href="/dental-treatment-turkey" className="hover:underline">Dental treatment in Turkey</Link></li>
              <li><Link href="/dental-implants-turkey" className="hover:underline">Dental implants in Turkey</Link></li>
              <li><Link href="/veneers-turkey" className="hover:underline">Dental veneers in Turkey</Link></li>
              <li><Link href="/hollywood-smile-turkey" className="hover:underline">Hollywood Smile in Turkey</Link></li>
              <li><Link href="/cosmetic-surgery-turkey" className="hover:underline">Cosmetic surgery in Turkey</Link></li>
              <li><Link href="/weight-loss-surgery-turkey" className="hover:underline">Weight loss surgery in Turkey</Link></li>
              <li><Link href="/eye-treatment-turkey" className="hover:underline">Eye treatment in Turkey</Link></li>
              <li>
                <Link href="/treatment-in-istanbul/womens-health" className="hover:underline">
                  Women&apos;s health treatment in Istanbul
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className="mt-20 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-950">
            Important disclaimer
          </h2>

          <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600">
            CareBridge Health is a referral and information service only. We
            are not a hospital, clinic, medical practice, or emergency medical
            provider. Any treatment is provided by independent healthcare
            providers in Turkey. Clinical licences, health tourism
            authorisations, medical advice, consent, and treatment outcomes are
            the responsibility of the relevant provider.
          </p>
        </section>
      </section>
    </main>
  );
}
