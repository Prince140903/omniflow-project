import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import EnquireButton from "@/components/EnquireButton";
import { partners, getAllProducts } from "@/data/partners";

export const metadata: Metadata = {
  title: "Products - Omniflow Technologies",
  description:
    "Industrial pumps and fluid management products. Armstrong Design Envelope pumps, LEO submersible pumps, March Pumpen chemical pumps, water filtration systems.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageBanner
        title="Products & Solutions"
        subtitle="Comprehensive pump systems and water treatment solutions from world-class manufacturers"
        breadcrumbs={[{ label: "Products" }]}
      />

      {/* All Products by Partner */}
      {partners.map((partner) => (
        <section
          key={partner.id}
          className="section-padding bg-white even:bg-industrial-gray-50"
        >
          <div className="container-wide">
            <div className="flex items-center gap-4 mb-8">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={120}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <div>
                <h2 className="text-2xl font-bold text-primary-900">
                  {partner.name}
                </h2>
                <p className="text-sm text-industrial-gray-600">
                  {partner.tagline}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {partner.products.map((product) => (
                <div
                  key={product.slug}
                  className="bg-white border border-industrial-gray-300 rounded overflow-hidden hover:shadow-lg hover:border-primary-500 transition-all group"
                >
                  <Link href={`/products/${product.slug}/`}>
                    <div className="aspect-[4/3] bg-industrial-gray-50 flex items-center justify-center p-3">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={280}
                        height={210}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                      />
                    </div>
                  </Link>
                  <div className="p-4">
                    <Link href={`/products/${product.slug}/`}>
                      <h3 className="text-sm font-bold text-primary-900 mb-2 group-hover:text-primary-600 transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-industrial-gray-600 leading-relaxed mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/products/${product.slug}/`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-primary-500 hover:text-primary-600 transition-colors"
                      >
                        View Details
                        <svg
                          className="w-3.5 h-3.5"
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
                      <EnquireButton
                        productName={product.name}
                        partnerName={partner.name}
                        variant="compact"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Additional Solutions */}
      <section className="section-padding bg-primary-900 text-white">
        <div className="container-wide">
          <SectionHeading
            title="Additional Solutions"
            subtitle="Beyond our partner products, we provide comprehensive water treatment and plant management solutions."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-primary-800/50 backdrop-blur-sm border border-primary-700 p-6 rounded">
              <h3 className="text-lg font-bold text-accent-orange mb-3">
                Water Filtration Systems
              </h3>
              <p className="text-sm text-primary-100 leading-relaxed">
                Automatic self-cleaning filters (screen & disc type) with more
                than 95% water savings. Membrane and micro filtration solutions
                for industrial water treatment.
              </p>
            </div>
            <div className="bg-primary-800/50 backdrop-blur-sm border border-primary-700 p-6 rounded">
              <h3 className="text-lg font-bold text-accent-orange mb-3">
                STP Plants
              </h3>
              <p className="text-sm text-primary-100 leading-relaxed">
                Sewage treatment plants for industrial and commercial
                applications with advanced water recycling capabilities for
                sustainable water management.
              </p>
            </div>
            <div className="bg-primary-800/50 backdrop-blur-sm border border-primary-700 p-6 rounded">
              <h3 className="text-lg font-bold text-accent-orange mb-3">
                Plant Manager Systems
              </h3>
              <p className="text-sm text-primary-100 leading-relaxed">
                Armstrong containerized fire/HVAC systems with sensorless
                technology for optimum energy savings and immediate return on
                investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Need Help Choosing the Right Product?"
        subtitle="Our team of experienced engineers can help you select the optimal pump and water treatment solution for your specific requirements."
      />
    </main>
  );
}
