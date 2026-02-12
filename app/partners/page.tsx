import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import PartnerSection from "@/components/PartnerSection";
import CTASection from "@/components/CTASection";
import { partners } from "@/data/partners";

export const metadata: Metadata = {
  title: "Our Partners - Omniflow Technologies",
  description:
    "Authorized distributor for Armstrong Fluid Technology, Armstrong International, LEO Pumps, and March Pumpen. Premium pump and fluid management solutions.",
};

export default function PartnersPage() {
  return (
    <main>
      <PageBanner
        title="Our Partners"
        subtitle="Authorized distributor for world-class pump and fluid management brands"
        breadcrumbs={[{ label: "Partners" }]}
      />

      {/* Partner Quick Navigation */}
      <section className="bg-white border-b border-industrial-gray-200 sticky top-[64px] z-40">
        <div className="container-wide">
          <div className="flex items-center gap-2 py-3 overflow-x-auto">
            <span className="text-sm font-medium text-industrial-gray-500 flex-shrink-0">
              Jump to:
            </span>
            {partners.map((partner) => (
              <a
                key={partner.id}
                href={`#${partner.id}`}
                className="text-sm font-medium text-primary-500 hover:text-primary-600 bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded transition-colors flex-shrink-0"
              >
                {partner.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Sections */}
      {partners.map((partner, index) => (
        <PartnerSection
          key={partner.id}
          partner={partner}
          reversed={index % 2 !== 0}
        />
      ))}

      <CTASection
        title="Interested in Our Partner Products?"
        subtitle="Contact us to learn more about how our partner products can solve your industrial challenges."
      />
    </main>
  );
}
