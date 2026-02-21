import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Solutions & Services - Omniflow Technologies",
  description:
    "Comprehensive sales, service support, and spare parts for industrial pump systems. Dedicated service team with critical spares in stock.",
};

export default function SolutionsPage() {
  return (
    <main>
      <PageBanner
        title="Solutions & Services"
        subtitle="Comprehensive sales, service support, and spare parts for your industrial needs"
        breadcrumbs={[{ label: "Solutions & Services" }]}
      />

      {/* Services Overview */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <SectionHeading
            title="What We Offer"
            subtitle="From consultation to after-sales support, we provide end-to-end solutions for your pump and energy solutions needs."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sales */}
            <div className="bg-white border border-industrial-gray-300 p-8 rounded-lg hover:shadow-lg hover:border-primary-500 transition-all">
              <div className="w-14 h-14 bg-primary-50 rounded-lg flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-primary-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-4">
                Sales & Consultation
              </h3>
              <p className="text-base text-industrial-gray-700 leading-relaxed mb-4">
                Our experienced team provides expert consultation to help you
                select the right pump and Energy solutions for your
                specific requirements.
              </p>
              <ul className="space-y-2">
                {[
                  "System design and engineering",
                  "Equipment selection and sizing",
                  "Energy audit and optimization",
                  "Customized solution proposals",
                  "Competitive pricing and delivery",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-industrial-gray-600"
                  >
                    <svg
                      className="w-4 h-4 text-accent-yellow flex-shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Service & Support */}
            <div className="bg-white border border-industrial-gray-300 p-8 rounded-lg hover:shadow-lg hover:border-primary-500 transition-all">
              <div className="w-14 h-14 bg-primary-50 rounded-lg flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-primary-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-4">
                Service & Support
              </h3>
              <p className="text-base text-industrial-gray-700 leading-relaxed mb-4">
                Our dedicated service team provides comprehensive after-sales
                support including installation, commissioning, and ongoing
                maintenance.
              </p>
              <ul className="space-y-2">
                {[
                  "Installation and commissioning",
                  "Preventive maintenance programs",
                  "On-site troubleshooting",
                  "Emergency breakdown support",
                  "Performance monitoring and optimization",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-industrial-gray-600"
                  >
                    <svg
                      className="w-4 h-4 text-accent-yellow flex-shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Spares & Parts */}
            <div className="bg-white border border-industrial-gray-300 p-8 rounded-lg hover:shadow-lg hover:border-primary-500 transition-all">
              <div className="w-14 h-14 bg-primary-50 rounded-lg flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-primary-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-4">
                Spares & Parts
              </h3>
              <p className="text-base text-industrial-gray-700 leading-relaxed mb-4">
                We keep stock of critical spares for faster service, ensuring
                minimal downtime for your operations with quick turnaround on
                parts supply.
              </p>
              <ul className="space-y-2">
                {[
                  "Critical spares in stock",
                  "Fast turnaround on orders",
                  "Genuine OEM parts",
                  "Mechanical seal replacements",
                  "Motor and VFD components",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-industrial-gray-600"
                  >
                    <svg
                      className="w-4 h-4 text-accent-yellow flex-shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="section-padding bg-primary-900 text-white">
        <div className="container-wide">
          <SectionHeading
            title="Our Three Pillars"
            subtitle="Everything we do is driven by our commitment to three core principles."
            light
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Energy Saving",
                description:
                  "Our Design Envelope technology and intelligent pump systems deliver immediate energy savings with measurable ROI from day one.",
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
              },
              {
                title: "Sustainability",
                description:
                  "Reclaim waste heat to lower operating costs and increase profitability. Decarbonization priorities and moving towards NetZero with intelligent high efficiency solutions.",
                icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
              },
              {
                title: "Space Saving",
                description:
                  "Compact, modular pump stations and containerized systems that minimize physical footprint while maximizing performance.",
                icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
              },
            ].map((pillar, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-accent-yellow/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-accent-yellow"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={pillar.icon}
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">{pillar.title}</h3>
                <p className="text-sm text-primary-200 leading-relaxed">
                  {pillar.description}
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
