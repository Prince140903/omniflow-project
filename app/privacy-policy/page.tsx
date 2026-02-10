import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Privacy Policy - Omniflow Technologies",
  description: "Privacy policy for Omniflow Technologies website.",
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PageBanner
        title="Privacy Policy"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-wide max-w-4xl">
          <div className="prose-industrial">
            <p>
              Last updated: {new Date().getFullYear()}
            </p>

            <h2>Introduction</h2>
            <p>
              Omniflow Technologies (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to
              protecting your privacy. This Privacy Policy explains how we
              collect, use, disclose, and safeguard your information when you
              visit our website.
            </p>

            <h2>Information We Collect</h2>
            <p>
              We may collect information about you in a variety of ways. The
              information we may collect on the website includes:
            </p>
            <h3>Personal Data</h3>
            <p>
              When you voluntarily provide it to us through our contact form, we
              may collect personally identifiable information, such as your name,
              email address, phone number, and company name.
            </p>
            <h3>Usage Data</h3>
            <p>
              We may automatically collect certain information when you visit our
              website, including your IP address, browser type, operating system,
              referring URLs, and information about how you interact with our
              website.
            </p>

            <h2>Use of Your Information</h2>
            <p>
              We may use information collected about you to:
            </p>
            <ul>
              <li>Respond to your inquiries and fulfill your requests</li>
              <li>Send you information about our products and services</li>
              <li>Improve our website and customer service</li>
              <li>Monitor and analyze usage and trends</li>
              <li>Comply with applicable laws and regulations</li>
            </ul>

            <h2>Disclosure of Your Information</h2>
            <p>
              We do not sell, trade, or otherwise transfer your personally
              identifiable information to third parties. We may share your
              information with trusted partners who assist us in operating our
              website or conducting our business, as long as those parties agree
              to keep this information confidential.
            </p>

            <h2>Security of Your Information</h2>
            <p>
              We use administrative, technical, and physical security measures to
              protect your personal information. While we strive to use
              commercially acceptable means to protect your information, no
              method of transmission over the Internet or electronic storage is
              100% secure.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy, please
              contact us at:
            </p>
            <ul>
              <li>Email: info@omniflowtech.com</li>
              <li>Phone: +91 93242 65310</li>
              <li>
                Address: 235, Ecstasy Business Park, J.S.D. Road, Mulund (W),
                Mumbai 400080
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
