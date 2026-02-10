import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import StatBlock from "@/components/StatBlock";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us - Omniflow Technologies",
  description:
    "Learn about Omniflow Technologies - 25+ years of experience in industrial pump solutions. Established 2020, serving Mumbai and Maharashtra.",
};

export default function AboutPage() {
  return (
    <main>
      <PageBanner
        title="About Us"
        subtitle="25+ years of industrial expertise powering sustainable solutions"
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Company Profile */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading title="Company Profile" />
              <p className="text-base text-industrial-gray-700 leading-relaxed mb-4">
                At Omniflow, our passion is to explore energy saving, water
                saving and space saving opportunities in the industry, thus
                reducing the footprint on the earth. Though established in 2020,
                the team here has a vast experience of more than 25 years in the
                industrial market.
              </p>
              <p className="text-base text-industrial-gray-700 leading-relaxed mb-4">
                We are authorized distributors for Armstrong Pumps, LEO Pumps,
                and March Pumpen. To cater to our clients faster, we have set up
                a strong service team and keep stock of critical spares for
                faster service.
              </p>
              <p className="text-base text-industrial-gray-700 leading-relaxed mb-6">
                Our team of experienced engineers and industry professionals
                works closely with clients to understand their unique challenges
                and deliver customized solutions that optimize energy
                consumption, reduce water waste, and minimize the physical
                footprint of industrial pump systems.
              </p>
              <Link
                href="/partners/"
                className="inline-flex items-center gap-2 text-primary-500 font-semibold hover:text-primary-600 transition-colors"
              >
                Meet Our Partners
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
            <div className="space-y-4">
              <div className="h-64 rounded-lg flex items-center justify-center">
                <Image
                  src="/images/facility.webp"
                  alt="Omniflow Technologies Facility"
                  width={300}
                  height={100}
                  className="h-60 w-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-industrial-gray-50">
        <div className="container-wide">
          <SectionHeading title="Mission & Vision" centered />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white border border-primary-200 p-8 rounded-lg">
              <div className="w-12 h-12 bg-primary-50 rounded flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">
                Our Mission
              </h3>
              <p className="text-base text-industrial-gray-700 leading-relaxed">
                To explore energy saving, water saving and space saving
                opportunities in the industry, thus reducing the footprint on
                the earth through innovative pump and water treatment solutions.
              </p>
            </div>
            <div className="bg-white border border-primary-200 p-8 rounded-lg">
              <div className="w-12 h-12 bg-primary-50 rounded flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">
                Our Vision
              </h3>
              <p className="text-base text-industrial-gray-700 leading-relaxed">
                To be the leading provider of sustainable and energy-efficient
                industrial fluid management solutions in India, setting
                benchmarks for environmental responsibility and operational
                excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <SectionHeading title="Key Facts" centered />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            <StatBlock label="Established" value="March 2020" />
            <StatBlock label="Experience" value="25+ Years" />
            <StatBlock label="Certifications" value="FM/UL Certified" />
            <StatBlock label="Location" value="Mumbai, India" />
            <StatBlock label="Clients" value="60+ Major" />
            <StatBlock label="Partners" value="4 Global Brands" />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-primary-900 text-white">
        <div className="container-wide">
          <SectionHeading
            title="Why Choose Omniflow"
            subtitle="25+ years of team experience delivering energy-saving, water-saving solutions with immediate ROI."
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "25+ Years Experience",
                description:
                  "Vast industrial market experience since 1995, company established 2020",
              },
              {
                title: "Authorized Distributor",
                description:
                  "Official partner for Armstrong Pumps, LEO Pumps, and March Pumpen",
              },
              {
                title: "95% Water Savings",
                description:
                  "Advanced filtration systems delivering more than 95% water conservation",
              },
              {
                title: "Maintenance-Free Pumps",
                description:
                  "Armstrong pumps with no bearings, reduced installation costs",
              },
              {
                title: "Strong Service Team",
                description:
                  "Dedicated service engineers with critical spares in stock",
              },
              {
                title: "Energy Efficiency",
                description:
                  "Immediate energy savings and ROI with Design Envelope technology",
              },
              {
                title: "FM/UL Certified",
                description:
                  "Certified fire pump systems meeting international standards",
              },
              {
                title: "Regional Coverage",
                description:
                  "Serving Mumbai, Thane, Nashik, Goa, and surrounding industrial areas",
              },
            ].map((strength, index) => (
              <div
                key={index}
                className="bg-primary-800/50 backdrop-blur-sm border border-primary-700 p-6 rounded"
              >
                <h3 className="text-lg font-bold mb-2 text-accent-orange">
                  {strength.title}
                </h3>
                <p className="text-sm text-primary-100 leading-relaxed">
                  {strength.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
