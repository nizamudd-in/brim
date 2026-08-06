import type { Metadata } from "next";
import LegalPage from "@/components/Legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | BRIM Burgers",
  description: "How BRIM Burgers collects, uses, and protects your data.",
};

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" updated="6 August 2026">
      <h2>What We Collect</h2>
      <p>
        When you enquire about a BRIM franchise, browse our menu, or contact us, we may collect
        your name, email address, phone number, and any details you choose to share with us —
        such as your preferred territory or investment budget.
      </p>

      <h2>How We Use It</h2>
      <p>
        We use the information you provide to respond to enquiries, process franchise
        applications, and improve our website and communications. We do not sell your personal
        data to third parties.
      </p>

      <h2>Cookies</h2>
      <p>
        Our website uses cookies to remember your preferences and understand how the site is
        used. See our <a href="/cookies">Cookie Policy</a> for details.
      </p>

      <h2>Your Rights</h2>
      <p>
        You can ask us to access, correct, or delete the personal data we hold about you at any
        time by contacting us at{" "}
        <a href="mailto:hello@brimburgers.co.uk">hello@brimburgers.co.uk</a>.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions about this policy, reach out to{" "}
        <a href="mailto:hello@brimburgers.co.uk">hello@brimburgers.co.uk</a>.
      </p>
    </LegalPage>
  );
}
