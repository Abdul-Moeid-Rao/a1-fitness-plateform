export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="mb-8 text-4xl font-bold">
        Privacy <span className="text-[#C6FF00]">Policy</span>
      </h1>
      <div className="prose-invert space-y-6 text-gray-300">
        <p className="text-sm text-gray-500">Last updated: August 2026</p>

        <h2 className="text-xl font-semibold text-white">1. Information We Collect</h2>
        <p>
          When you create an account, we collect your name, email address, and
          password (hashed). If you use our calculators or progress tracker, we
          store the health metrics you voluntarily provide (height, weight, age,
          etc.).
        </p>

        <h2 className="text-xl font-semibold text-white">2. How We Use Your Data</h2>
        <p>
          Your data is used solely to provide and improve the PulseFit service:
          displaying your calculator history, tracking your progress, and
          personalizing your experience. We do not sell, rent, or share your
          personal data with third parties for marketing purposes.
        </p>

        <h2 className="text-xl font-semibold text-white">3. Data Storage & Security</h2>
        <p>
          Your data is stored securely on Neon PostgreSQL servers with
          encryption at rest and in transit. Passwords are hashed using
          industry-standard algorithms. We use Better Auth for secure session
          management.
        </p>

        <h2 className="text-xl font-semibold text-white">4. Cookies</h2>
        <p>
          We use essential cookies for authentication sessions only. We do not
          use tracking or advertising cookies.
        </p>

        <h2 className="text-xl font-semibold text-white">5. Your Rights</h2>
        <p>
          You may request to view, export, or delete your personal data at any
          time by contacting us through the Contact page. Account deletion
          removes all associated data permanently.
        </p>

        <h2 className="text-xl font-semibold text-white">6. Contact</h2>
        <p>
          For privacy-related questions, reach out via our{" "}
          <a href="/contact" className="text-[#C6FF00] hover:underline">
            Contact page
          </a>
          .
        </p>
      </div>
    </div>
  );
}
