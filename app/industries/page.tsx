import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import IndustryCard from "@/components/IndustryCard";
import CTASection from "@/components/CTASection";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries Served - Omniflow Technologies",
  description:
    "Serving pharmaceutical, chemical, steel, semiconductor, solar, and hospitality industries across Mumbai and Maharashtra with industrial pump solutions.",
};

export default function IndustriesPage() {
  return (
    <main>
      <PageBanner
        title="Industries Served"
        subtitle="Serving 60+ major clients across diverse industrial sectors in Mumbai and surrounding regions"
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-wide">
          <SectionHeading
            title="Sectors We Serve"
            subtitle="Our extensive experience across multiple industries allows us to deliver specialized pump and fluid management solutions tailored to sector-specific requirements."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <IndustryCard key={index} industry={industry} />
            ))}
          </div>
        </div>
      </section>

      {/* Key Clients */}
      <section className="section-padding bg-industrial-gray-50">
        <div className="container-wide">
          <SectionHeading
            title="Key Clients"
            subtitle="Trusted by leading companies across India's industrial landscape."
            centered
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              "Croda Chemicals",
              "JSW Ltd",
              "Vinati Organics",
              "Pidilite",
              "Laxmi Organics",
              "BASF",
              "Cipla",
              "Sun Pharma",
              "Jupiter Hospital",
              "Fortis Hospital",
              "Vivanta",
              "Marriott",
            ].map((client, index) => (
              <div
                key={index}
                className="bg-white border border-industrial-gray-300 p-4 rounded text-center"
              >
                <p className="text-sm font-medium text-primary-900">{client}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need Solutions for Your Industry?"
        subtitle="Our team understands the unique requirements of each industrial sector. Contact us for a customized consultation."
      />
    </main>
  );
}
