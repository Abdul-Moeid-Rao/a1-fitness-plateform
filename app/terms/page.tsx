export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="mb-8 text-4xl font-bold">
        Terms of <span className="text-[#C6FF00]">Service</span>
      </h1>
      <div className="space-y-6 text-gray-300">
        <p className="text-sm text-gray-500">Last updated: August 2026</p>

        <h2 className="text-xl font-semibold text-white">1. Acceptance</h2>
        <p>
          By accessing or using PulseFit, you agree to these Terms of Service.
          If you do not agree, please do not use the platform.
        </p>

        <h2 className="text-xl font-semibold text-white">2. Description of Service</h2>
        <p>
          PulseFit provides an exercise library, health calculators, fitness
          articles, and progress tracking tools. The service is provided
          &quot;as is&quot; without warranties of any kind.
        </p>

        <h2 className="text-xl font-semibold text-white">3. Not Medical Advice</h2>
        <p>
          Content on PulseFit is for informational purposes only and does not
          constitute medical advice. Always consult a qualified healthcare
          provider before starting any exercise or nutrition program.
        </p>

        <h2 className="text-xl font-semibold text-white">4. User Accounts</h2>
        <p>
          You are responsible for maintaining the confidentiality of your
          account credentials. You must provide accurate information when
          registering. We reserve the right to suspend accounts that violate
          these terms.
        </p>

        <h2 className="text-xl font-semibold text-white">5. Acceptable Use</h2>
        <p>
          You agree not to misuse the platform, attempt to gain unauthorized
          access, scrape content, or use the service for any unlawful purpose.
        </p>

        <h2 className="text-xl font-semibold text-white">6. Intellectual Property</h2>
        <p>
          All content on PulseFit — including text, design, and code — is the
          property of PulseFit and protected by applicable laws.
        </p>

        <h2 className="text-xl font-semibold text-white">7. Limitation of Liability</h2>
        <p>
          PulseFit shall not be liable for any indirect, incidental, or
          consequential damages arising from your use of the platform.
        </p>

        <h2 className="text-xl font-semibold text-white">8. Changes</h2>
        <p>
          We may update these terms from time to time. Continued use of the
          platform after changes constitutes acceptance of the new terms.
        </p>
      </div>
    </div>
  );
}
