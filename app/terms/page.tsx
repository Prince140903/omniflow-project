import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Terms of Service - Omniflow Technologies",
  description: "Terms of service for Omniflow Technologies website.",
};

export default function TermsPage() {
  return (
    <main>
      <PageBanner
        title="Terms of Service"
        breadcrumbs={[{ label: "Terms of Service" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-wide max-w-4xl">
          <div className="prose-industrial">
            <p>
              Last updated: {new Date().getFullYear()}
            </p>

            <h2>Acceptance of Terms</h2>
            <p>
              By accessing and using the Omniflow Technologies website, you
              accept and agree to be bound by the terms and provisions of this
              agreement. If you do not agree to these terms, please do not use
              our website.
            </p>

            <h2>Use of Website</h2>
            <p>
              The content of this website is for your general information and use
              only. It is subject to change without notice. You may not use this
              website for any purpose that is unlawful or prohibited by these
              terms.
            </p>

            <h2>Products and Services</h2>
            <p>
              The information about products and services on this website is
              provided for informational purposes only. Actual product
              specifications, availability, and pricing may vary. Please contact
              us directly for the most current information regarding our products
              and services.
            </p>

            <h2>Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos,
              images, and software, is the property of Omniflow Technologies or
              its content suppliers and is protected by copyright and
              intellectual property laws. Unauthorized use of any materials on
              this website may violate copyright, trademark, and other laws.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              Omniflow Technologies shall not be liable for any damages arising
              from the use or inability to use the materials on this website,
              even if Omniflow Technologies has been notified of the possibility
              of such damages. This includes, but is not limited to, direct,
              indirect, incidental, punitive, and consequential damages.
            </p>

            <h2>Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. These links
              are provided for your convenience only. We have no control over the
              content of these websites and accept no responsibility for them or
              for any loss or damage that may arise from your use of them.
            </p>

            <h2>Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in
              accordance with the laws of India, and you submit to the exclusive
              jurisdiction of the courts located in Mumbai, Maharashtra.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes
              will be effective immediately upon posting on this website. Your
              continued use of the website after changes are posted constitutes
              your acceptance of the modified terms.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about these Terms of Service, please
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
