import type { Metadata } from "next";
import LegalPage from "@/components/Legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy | BRIM Burgers",
  description: "How BRIM Burgers uses cookies across brimburgers.co.uk.",
};

export default function Page() {
  return (
    <LegalPage title="Cookie Policy" updated="6 August 2026">
      <h2>What Are Cookies</h2>
      <p>
        Cookies are small text files stored on your device that help websites remember your
        preferences and understand how visitors use the site.
      </p>

      <h2>How We Use Cookies</h2>
      <ul>
        <li>Essential cookies — required for the site to function correctly.</li>
        <li>Performance cookies — help us understand how visitors browse the site.</li>
        <li>Preference cookies — remember choices you&rsquo;ve made, like reduced motion.</li>
      </ul>

      <h2>Managing Cookies</h2>
      <p>
        Most browsers let you control cookies through their settings. Blocking some cookies may
        affect how parts of the site work.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email{" "}
        <a href="mailto:hello@brimburgers.co.uk">hello@brimburgers.co.uk</a>.
      </p>
    </LegalPage>
  );
}
