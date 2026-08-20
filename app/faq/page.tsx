import PageBanner from "@/components/PageBanner";

export const metadata = { title: "FAQ" };

const faqs = [
  {
    q: "Is PulseFit free to use?",
    a: "Yes! All core features — the exercise library, calculators, and articles — are completely free. Just create an account to save your results and track progress.",
  },
  {
    q: "How accurate are the health calculators?",
    a: "Our calculators use scientifically validated formulas (Mifflin-St Jeor for BMR, standard BMI formula, etc.). They provide reliable estimates, but individual results may vary. Consult a healthcare professional for medical advice.",
  },
  {
    q: "Can I use PulseFit on my phone?",
    a: "Absolutely. The platform is fully responsive and works on any device with a modern browser — phone, tablet, or desktop.",
  },
  {
    q: "How do I track my progress?",
    a: "After creating an account, go to your Profile page and use the Progress section to log weight, body fat, and measurements. You can add entries as often as you like.",
  },
  {
    q: "Are the exercise instructions suitable for beginners?",
    a: "Yes. Every exercise includes a difficulty badge (beginner, intermediate, advanced) and step-by-step instructions. Filter by 'beginner' in the library to find suitable exercises.",
  },
  {
    q: "How do I reset my password?",
    a: "Click 'Forgot password?' on the login page, enter your email, and we'll send you a reset link. The link expires after 1 hour.",
  },
  {
    q: "Can I suggest a new exercise or article topic?",
    a: "We'd love to hear from you! Use the Contact page to send us your suggestions.",
  },
  {
    q: "Is my data private?",
    a: "Yes. We never sell your data. Read our Privacy Policy for full details on how we handle your information.",
  },
];

export default function FAQPage() {
  return (
    <>
      <PageBanner
        image="/images/features/progress.jpg"
        title="Frequently Asked"
        accent="Questions"
        description="Everything you need to know about PulseFit."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="space-y-4">
        {faqs.map((f, i) => (
          <details
            key={i}
            className="group rounded-2xl border border-white/10 bg-[#1f2937] open:border-[#C6FF00]/30"
          >
            <summary className="cursor-pointer px-6 py-4 font-semibold transition group-open:text-[#C6FF00]">
              {f.q}
            </summary>
            <p className="px-6 pb-4 text-sm text-gray-400">{f.a}</p>
          </details>
        ))}
      </div>
      </div>
    </>
  );
}
