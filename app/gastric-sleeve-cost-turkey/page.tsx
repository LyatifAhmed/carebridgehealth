import type { Metadata } from "next";
import TreatmentLanding from "../components/TreatmentLanding";

export const metadata: Metadata = {
  openGraph: { images: ["https://www.carebridgehealth.co/hero-medical.avif"] },
  twitter: { card: "summary_large_image", images: ["https://www.carebridgehealth.co/hero-medical.avif"] },
  alternates: { canonical: "/gastric-sleeve-cost-turkey" },
  title: "Gastric Sleeve Cost Turkey 2026: Prices, Packages & Recovery",
  description: "Discover gastric sleeve surgery prices in Turkey, what's included, recovery expectations and how to compare treatment providers.",
};

export default function GastricSleeveCostTurkeyPage() {
  return (
    <TreatmentLanding
      heroImage={{
        src: "/hero-medical.avif",
        alt: "Illustrative medical consultation environment",
        caption: "Illustrative image, not a partner facility, real patient or treatment result.",
      }}
      eyebrow="Gastric sleeve cost Turkey"
      title="Understanding gastric sleeve surgery costs in Turkey"
      intro="Many international patients researching weight loss surgery compare treatment options in Turkey. Understanding cost factors is an important part of making an informed decision."
      heroNote="Pricing may vary depending on hospital facilities, surgeon experience, pre-operative testing, accommodation arrangements, and aftercare support."
      suitableFor={[
        "Patients researching gastric sleeve surgery costs.",
        "People comparing UK and Turkey weight loss surgery options.",
        "Patients wanting a better understanding of treatment planning.",
      ]}
      whyTurkey={[
        "Turkey is a well-known destination for bariatric surgery.",
        "Many hospitals regularly support international patients.",
        "Patients often compare overall treatment packages and support services.",
      ]}
      processSteps={[
        "You explain your goals and current situation.",
        "We help clarify common planning questions and treatment considerations.",
        "With your permission, we introduce you to our Turkish medical tourism partner, which handles appointments and treatment coordination.",
      ]}
      faq={[
        {
          question: "Why do gastric sleeve prices vary?",
          answer:
            "Pricing may differ due to hospital facilities, surgeon experience, package inclusions, testing requirements, and aftercare arrangements.",
        },
        {
          question: "Is the lowest price always best?",
          answer:
            "Not necessarily. Patients should consider clinical standards, communication quality, aftercare support, and overall suitability.",
        },
        {
          question: "Can suitability be confirmed remotely?",
          answer:
            "An initial review may be possible remotely, but final suitability decisions must come from treating healthcare professionals.",
        },
      ]}
    />
  );
}
