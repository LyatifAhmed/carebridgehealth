import type { Metadata } from "next";
import TreatmentLanding from "../components/TreatmentLanding";

export const metadata: Metadata = {
  title: "Cosmetic Surgery Turkey 2026: Costs, Clinics & Recovery",
  description: "Explore cosmetic surgery in Turkey, compare procedures, expected prices, recovery and trusted treatment guidance.",
  alternates: {
    canonical: "/cosmetic-surgery-turkey",
  },
};

export default function CosmeticSurgeryTurkeyPage() {
  return (
    <TreatmentLanding
      eyebrow="Cosmetic surgery Turkey"
      title="Cosmetic surgery in Turkey with better pre-treatment clarity"
      intro="Turkey attracts international interest for cosmetic surgery across a wide range of procedures. CareBridge Health helps patients approach cosmetic treatment more carefully, with better coordination and a stronger focus on suitability and planning."
      heroNote="Cosmetic surgery is a serious decision. Good coordination starts with realistic expectations, appropriate screening, and careful provider selection rather than impulse booking."
      suitableFor={[
        "Patients considering cosmetic procedures abroad for the first time.",
        "People who want support navigating options with more care and discretion.",
        "Patients comparing destination, recovery, and treatment planning factors.",
      ]}
      whyTurkey={[
        "Private cosmetic surgery options are widely available across multiple cities.",
        "Patients can compare written quotes, suitability, risks and aftercare with their treating clinician.",
        "Turkey remains one of the most talked-about destinations in this category.",
      ]}
      processSteps={[
        "You tell us what procedure you are considering and any concerns around timing, recovery, and expectations.",
        "We help you think through key decision points before moving ahead.",
        "With your permission, we introduce you to our Turkish medical tourism partner, which handles appointments and treatment coordination.",
      ]}
      faq={[
        {
          question: "Is cosmetic surgery abroad right for everyone?",
          answer:
            "No. Suitability depends on your health, expectations, treatment type, recovery needs, and whether travelling for surgery makes sense in your case.",
        },
        {
          question: "How should I plan travel around surgery?",
          answer:
            "Surgery is a serious medical decision, not a holiday. Discuss recovery, complications, travel timing and fitness to fly directly with your clinician before booking any travel.",
        },
        {
          question: "Do you help choose between Antalya and Istanbul?",
          answer:
            "Yes, at a coordination level. The better city depends on the procedure, provider access, and your preferred recovery setting.",
        },
      ]}
    />
  );
}
