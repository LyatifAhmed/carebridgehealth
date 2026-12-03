import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroCursor from "../components/HeroCursor";

export const metadata: Metadata = {
  title: "Medical Treatment in Istanbul for International Patients",
  description:
    "Explore private medical treatment in Istanbul through CareBridge Health. Carefully selected clinics, structured guidance, and UK-based referral for patients seeking clarity and discretion.",
  alternates: {
    canonical: "/treatment-in-istanbul",
  },
};

const treatmentAreas = [
  {
    title: "Dental treatments",
    desc: "Implants, veneers, full-mouth restoration, and smile design through clinics within the Turkish partner’s network.",
    href: "/dental-treatment-turkey",
  },
  {
    title: "Hair transplant",
    desc: "Natural-result focused options with structured planning, aftercare guidance, and clear pre-travel coordination.",
    href: "/hair-transplant-turkey",
  },
  {
    title: "Eye treatments",
    desc: "Selected vision-focused procedures and specialist pathways for patients seeking a more organised process.",
    href: "/eye-treatment-turkey",
  },
  {
    title: "Cosmetic surgery",
    desc: "Selected face, body, and aesthetic procedures handled through trusted providers with privacy and clarity.",
    href: "/cosmetic-surgery-turkey",
  },
  {
    title: "Weight loss surgery",
    desc: "Selected bariatric procedures with case-by-case review and better structure before travel.",
    href: "/weight-loss-surgery-turkey",
  },
  {
    title: "Women’s health",
    desc: "Selected gynaecological and functional procedures approached with discretion and careful communication.",
    href: "/treatment-in-istanbul/womens-health",
  },
];

const reasons = [
  "Advanced hospitals and specialist-led teams",
  "Strong fit for more complex procedures",
  "Broader treatment ecosystem in a major medical city",
  "Structured patient journey before travel",
  "Clearer coordination for international patients travelling to Turkey",
];

const processSteps = [
  {
    title: "Tell us what you need",
    desc: "Share your treatment interest, timing, and any priorities through our enquiry form.",
  },
  {
    title: "We receive your enquiry",
    desc: "We respond to your enquiry and offer an introduction to our Turkish partner in Istanbul.",
  },
  {
    title: "Receive clear next steps",
    desc: "If suitable, we guide you on the next stage with selected provider options and practical direction.",
  },
];

export default function TreatmentInIstanbulPage() {
  return (
    <main className="bg-[#fcfaf7] text-slate-900">
      <section
        id="hero-section"
        className="relative min-h-[88svh] overflow-hidden cursor-none"
      >
        <Image
          src="/istanbul-hero.avif"
          alt="Illustrative Istanbul setting"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-slate-950/42" />
        <span className="absolute right-4 bottom-4 z-20 rounded bg-slate-950/80 px-3 py-1 text-xs text-white">Illustrative image</span>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/28 to-transparent" />
        <HeroCursor containerId="hero-section" />

        <div className="relative z-10 flex min-h-[88svh] items-center pt-24">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="max-w-3xl">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/72">
                CareBridge Health
              </p>

              <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-white md:text-7xl">
                Medical treatment in Istanbul,
                <span className="block text-white/88">
                  with introductions from the UK
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-white/82 md:text-lg">
                We introduce international patients to our Turkish medical tourism partner in Istanbul, which coordinates appointments with treating healthcare professionals. Optional flight, hotel and airport transfer arrangements are available through the partner on request, subject to a separate quote. For adults aged 18 and over. Our introduction is free; we earn referral commissions from our Turkish partner when referred patients purchase services.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/80">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                  Referral to local providers
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                  Major medical city
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                  UK-based referral
                </span>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/#form"
                  className="inline-flex items-center rounded-full bg-white px-7 py-4 text-sm font-medium text-slate-950 transition hover:-translate-y-0.5 hover:opacity-95"
                >
                  Request a free introduction
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
              Why Istanbul
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">
              A strong option for specialist-led and more complex treatment pathways
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              We do not present every destination in the same way. Istanbul is
              often the better fit for patients who prioritise advanced hospital
              environments, access to specialist teams, and a broader medical
              ecosystem for selected procedures.
            </p>

            <div className="mt-8 space-y-4 text-base leading-8 text-slate-700">
              {reasons.map((item) => (
                <p key={item}>• {item}</p>
              ))}
            </div>

            <p className="mt-8 text-base leading-8 text-slate-600">
              For many patients, the appeal of Istanbul is not only access to a
              wider specialist environment, but also the ability to approach
              more complex treatment decisions with more structure before
              travelling.
            </p>

            <p className="mt-6 text-sm text-slate-500">
              If you are still comparing providers, you can read our{" "}
              <Link
                href="/blog/how-to-choose-a-clinic-in-turkey"
                className="underline underline-offset-4 hover:text-slate-900"
              >
                guide on how to choose a clinic in Turkey
              </Link>{" "}
              before making a decision.
            </p>
          </div>

          <div className="relative h-[520px] w-full overflow-hidden rounded-[32px]">
            <Image
              src="/trust.avif"
              alt="Illustrative healthcare scene, not a partner facility"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[80%_center] md:object-center"
            />
            <span className="absolute bottom-3 right-3 rounded bg-white/95 px-2 py-1 text-xs text-slate-700">Illustrative image, not a partner facility</span>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f4ef] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
              Treatment areas
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">
              Treatment categories for which you can request an introduction
            </h2>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Every case is reviewed individually. We focus on clear guidance,
              careful coordination, and a more private patient experience before
              travel.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {treatmentAreas.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-[28px] border border-slate-200/80 bg-white p-7 shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
              >
                <h3 className="text-xl font-semibold tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.desc}
                </p>
                <p className="mt-5 text-sm font-medium text-slate-900">
                  Learn more
                  <span className="ml-1 inline-block transition group-hover:translate-x-1">
                    →
                  </span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:items-center">
          <div className="relative h-[560px] w-full overflow-hidden rounded-[32px]">
            <Image
              src="/hero-medical.avif"
              alt="Illustrative treatment planning scene"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[30%_center] md:object-center"
            />
            <span className="absolute bottom-3 right-3 rounded bg-white/95 px-2 py-1 text-xs text-slate-700">Illustrative image, not a treatment result</span>
          </div>

          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
              Our approach
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">
              Designed for patients who want more clarity before travelling
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              We understand that international treatment decisions can feel
              overwhelming. Our role is not to make unrealistic promises, but to
              help create a more structured and better-informed process for
              patients considering Istanbul. For patients researching more
              specialist-led gynaecological pathways, you can also review our{" "}
              <Link
                href="/treatment-in-istanbul/womens-health"
                className="underline decoration-slate-400 underline-offset-4"
              >
                women’s health treatment page in Istanbul
              </Link>.
            </p>

            <div className="mt-8 space-y-4 text-base leading-8 text-slate-700">
              <p>• Clearer communication before travel</p>
              <p>• Better structure around selected provider options</p>
              <p>• A more discreet and professionally handled experience</p>
              <p>• UK-based guidance before you travel from your home country to Turkey</p>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/#form"
                className="inline-flex rounded-full bg-slate-950 px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:opacity-95"
              >
                Start your enquiry
              </Link>

              <Link
                href="/"
                className="inline-flex rounded-full border border-slate-300 px-7 py-4 text-sm font-medium text-slate-900 transition hover:-translate-y-0.5"
              >
                Back to homepage
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
              Process
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">
              How it works
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_10px_30px_rgba(15,23,42,0.03)]"
              >
                <div className="text-sm text-slate-500">Step {index + 1}</div>
                <div className="mt-3 text-lg font-medium tracking-[-0.02em]">
                  {step.title}
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="form" className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-[32px] border border-slate-200/80 bg-[#fcfaf7] p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] md:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
                Free introduction
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em]">
                Considering treatment in Istanbul?
              </h2>

              <p className="mt-4 text-base leading-8 text-slate-600">
                Tell us what you are considering and we will review your enquiry
                with care and help you understand the available pathways in Istanbul.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/treatment-in-istanbul/womens-health"
                className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900 transition hover:-translate-y-0.5"
              >
                Explore women’s health in Istanbul
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/#form"
                className="inline-flex rounded-full bg-slate-950 px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:opacity-95"
              >
                Send a free enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14 text-sm leading-7 text-slate-500">
        CareBridge Health provides marketing, introductions and referrals only.
        Our Turkish medical tourism partner alone arranges appointments,
        treatment and optional travel. Treating clinicians deliver medical care.
      </section>

      
    </main>
  );
}
