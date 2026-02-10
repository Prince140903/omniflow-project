import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/partners";
import EnquireButton from "@/components/EnquireButton";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} - Omniflow Technologies`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product.slug, product.partnerId);

  return (
    <main>
      {/* Breadcrumb + Enquire Now bar */}
      <section className="bg-primary-900">
        <div className="container-wide py-4">
          <div className="flex items-center justify-between">
            <nav className="text-sm text-primary-200">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link
                href="/products/"
                className="hover:text-white transition-colors"
              >
                Products
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">{product.name}</span>
            </nav>
            <EnquireButton
              productName={product.name}
              partnerName={product.partnerName}
            />
          </div>
        </div>
      </section>

      {/* Product Detail */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Product Image */}
            <div className="bg-industrial-gray-50 border border-industrial-gray-200 rounded-lg p-4 flex items-center justify-center">
              <Image
                src={product.image}
                alt={product.name}
                width={600}
                height={450}
                className="w-full h-auto max-h-[450px] object-contain rounded"
              />
            </div>

            {/* Product Info */}
            <div>
              {/* Partner badge */}
              <Link
                href={`/partners/#${product.partnerId}`}
                className="inline-flex items-center gap-2 bg-primary-50 border border-primary-200 rounded px-3 py-1.5 mb-4 hover:bg-primary-100 transition-colors"
              >
                <Image
                  src={product.partnerLogo}
                  alt={product.partnerName}
                  width={80}
                  height={30}
                  className="h-5 w-auto"
                />
                <span className="text-xs text-primary-700 font-medium">
                  {product.partnerName}
                </span>
              </Link>

              <h1 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
                {product.name}
              </h1>

              <p className="text-base text-industrial-gray-700 leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Enquire Now - prominent */}
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-6 mb-8">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-sm font-medium text-primary-900">
                      Interested in this product?
                    </p>
                    <p className="text-xs text-industrial-gray-600">
                      Get pricing, specs, and availability from our team
                    </p>
                  </div>
                  <EnquireButton
                    productName={product.name}
                    partnerName={product.partnerName}
                  />
                </div>
              </div>

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold text-primary-900 mb-4">
                    Key Features
                  </h2>
                  <ul className="space-y-3">
                    {product.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-industrial-gray-700"
                      >
                        <svg
                          className="w-5 h-5 text-accent-yellow flex-shrink-0 mt-0.5"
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
                        <span className="text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section-padding bg-industrial-gray-50">
          <div className="container-wide">
            <h2 className="text-2xl font-bold text-primary-900 mb-8">
              More from {product.partnerName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.slice(0, 6).map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}/`}
                  className="bg-white border border-industrial-gray-300 rounded overflow-hidden hover:shadow-lg hover:border-primary-500 transition-all group"
                >
                  <div className="aspect-[4/3] bg-industrial-gray-50 flex items-center justify-center p-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={300}
                      height={225}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-primary-900 group-hover:text-primary-600 transition-colors mb-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-industrial-gray-500 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Enquiry CTA */}
      <section className="bg-primary-900 text-white">
        <div className="container-wide py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                Ready to get started with {product.name}?
              </h2>
              <p className="text-primary-200">
                Contact us for detailed specifications, pricing, and expert
                consultation.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <EnquireButton
                productName={product.name}
                partnerName={product.partnerName}
              />
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded border border-white/30 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
