import Image from "next/image";
import Link from "next/link";
import type { Partner } from "@/data/partners";
import EnquireButton from "@/components/EnquireButton";

interface PartnerSectionProps {
  partner: Partner;
  reversed?: boolean;
}

export default function PartnerSection({
  partner,
  reversed,
}: PartnerSectionProps) {
  return (
    <div
      id={partner.id}
      className={`scroll-mt-header ${reversed ? "bg-industrial-gray-50" : "bg-white"}`}
    >
      <div className="container-wide section-padding">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-12 flex-shrink-0">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={160}
                height={48}
                className="h-12 w-auto object-contain"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-primary-900">
                {partner.name}
              </h2>
              <p className="text-sm text-primary-500 font-medium">
                {partner.tagline}
              </p>
            </div>
          </div>
          <p className="text-base text-industrial-gray-700 leading-relaxed max-w-4xl">
            {partner.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partner.products.map((product) => (
            <div
              key={product.slug}
              className="bg-white border border-industrial-gray-300 rounded overflow-hidden hover:shadow-lg hover:border-primary-500 transition-all group"
            >
              {/* Product Image */}
              <Link href={`/products/${product.slug}/`}>
                <div className="aspect-[4/3] bg-industrial-gray-50 flex items-center justify-center p-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={225}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
              </Link>

              <div className="p-5">
                <Link href={`/products/${product.slug}/`}>
                  <h3 className="text-lg font-bold text-primary-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-sm text-industrial-gray-700 leading-relaxed mb-4 line-clamp-3">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <Link
                    href={`/products/${product.slug}/`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary-500 hover:text-primary-600 transition-colors"
                  >
                    View Details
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
    </div>
  );
}
