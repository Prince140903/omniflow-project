import type { Metadata } from "next";
import Image from "next/image";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import IndustryCard from "@/components/IndustryCard";
import CTASection from "@/components/CTASection";
import { industries } from "@/data/industries";
import { projects } from "@/data/projects";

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

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {projects.slice(0, 12).map((project, index) => (
              <div
                key={index}
                className="bg-white border border-industrial-gray-300 p-5 rounded flex flex-col items-center justify-center gap-3 hover:shadow-md hover:border-primary-500 transition-all"
              >
                <div className="h-12 w-full flex items-center justify-center">
                  <Image
                    src={project.logo}
                    alt={project.client}
                    width={120}
                    height={48}
                    className="max-h-12 max-w-full w-auto h-auto object-contain"
                  />
                </div>
                <p className="text-xs font-medium text-industrial-gray-600 text-center">
                  {project.client}
                </p>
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
