import Link from "next/link";
import Image from "next/image";
import { partners, getAllProducts } from "@/data/partners";
import CTASection from "@/components/CTASection";
import StatBlock from "@/components/StatBlock";
import EnquireButton from "@/components/EnquireButton";
import ScrollReveal from "@/components/ScrollReveal";
import HeroSlideshow from "@/components/HeroSlideshow";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen -mt-24 flex flex-col overflow-hidden">
        {/* Video Background - Desktop Only */}
        <div className="absolute inset-0 hidden lg:block">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/videoplayback.mp4" type="video/mp4" />
          </video>
          {/* Subtle vignette - heavier at bottom for CTA contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-primary-900/20"></div>
        </div>

        {/* Image Slideshow - Mobile & Tablet Only */}
        <HeroSlideshow />

        {/* Spacer to push content to bottom */}
        <div className="flex-1" />

        {/* Bottom CTA area */}
        <div className="relative z-10 pb-20 md:pb-24">
          <div className="container-wide">
            <div className="animate-fade-in-up-delay-1 flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 bg-accent-yellow hover:bg-accent-yellow/90 text-primary-900 font-semibold px-8 py-4 rounded transition-all hover:scale-105 shadow-lg"
              >
                Get in Touch
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
              <Link
                href="/products/"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold px-8 py-4 rounded border border-white/30 transition-all hover:scale-105 shadow-lg"
              >
                Explore Products
                <svg
                  className="w-5 h-5"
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
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce-gentle">
          <div className="flex flex-col items-center gap-1 text-white/60">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal direction="right">
              <div>
                <h2 className="text-3xl font-bold text-primary-900 mb-6">
                  About Omniflow
                </h2>
                <p className="text-base text-industrial-gray-700 leading-relaxed mb-4">
                  At Omniflow, our passion is to explore energy saving, water
                  saving and space saving opportunities in the industry, thus
                  reducing the footprint on the earth. Though established in
                  2020, the team here has a vast experience of more than 25 years
                  in the industrial market.
                </p>
                <p className="text-base text-industrial-gray-700 leading-relaxed mb-6">
                  We are authorized distributors for Armstrong Pumps, LEO Pumps,
                  and March Pumpen. To cater to our clients faster, we have set
                  up a strong service team and keep stock of critical spares for
                  faster service.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <StatBlock label="Established" value="March 2020" />
                  <StatBlock label="Experience" value="5+ Years" />
                  <StatBlock label="Certifications" value="FM/UL Certified" />
                  <StatBlock label="Location" value="Mumbai, India" />
                </div>

                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 text-primary-500 font-semibold hover:text-primary-600 transition-colors"
                >
                  Learn More About Us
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
            </ScrollReveal>

            <ScrollReveal direction="left">
              <div className="space-y-4">
                <div className="h-64 rounded-lg flex items-center justify-center">
                  <Image
                    src="/images/facility.webp"
                    alt="Omniflow Technologies"
                    width={300}
                    height={100}
                    className="h-60 w-auto"
                  />
                </div>
                <div className="bg-primary-50 border border-primary-200 p-6 rounded-lg">
                  <h3 className="font-bold text-primary-900 mb-3">
                    Our Mission
                  </h3>
                  <p className="text-sm text-industrial-gray-700 leading-relaxed">
                    To explore energy saving, water saving and space saving
                    opportunities in the industry, thus reducing the footprint
                    on the earth through innovative pump and energy solutions.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-industrial-gray-50">
        <div className="container-wide">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-primary-900 mb-4">
                  Products & Solutions
                </h2>
                <p className="text-base text-industrial-gray-700 max-w-3xl">
                  Authorized distributor for leading global manufacturers,
                  providing comprehensive pump systems and energy solutions.
                </p>
              </div>
              <Link
                href="/products/"
                className="hidden md:inline-flex items-center gap-2 text-primary-500 font-semibold hover:text-primary-600 transition-colors"
              >
                View All Products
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
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getAllProducts()
              .slice(0, 6)
              .map((product, index) => (
                <ScrollReveal key={product.slug} delay={index * 80}>
                  <div className="bg-white border border-industrial-gray-300 rounded overflow-hidden hover:shadow-lg hover:border-primary-500 transition-all group">
                    <Link href={`/products/${product.slug}/`}>
                      <div className="aspect-[4/3] bg-industrial-gray-50 flex items-center justify-center p-4">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={300}
                          height={225}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                          style={{ width: "auto", height: "auto" }}
                        />
                      </div>
                    </Link>
                    <div className="p-5">
                      <Link href={`/products/${product.slug}/`}>
                        <h3 className="text-lg font-bold text-primary-900 mb-2 group-hover:text-primary-600 transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-industrial-gray-700 leading-relaxed mb-4 line-clamp-2">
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
                          partnerName={product.partnerName}
                          variant="compact"
                        />
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/products/"
              className="inline-flex items-center gap-2 text-primary-500 font-semibold hover:text-primary-600 transition-colors"
            >
              View All Products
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
        </div>
      </section>

      {/* Partners Row */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary-900 mb-4">
                Our Partners
              </h2>
              <p className="text-base text-industrial-gray-700 max-w-2xl mx-auto">
                Authorized distributor for world-class pump and fluid management
                brands.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <ScrollReveal key={partner.id} delay={index * 100}>
                <Link
                  href={`/partners/#${partner.id}`}
                  className="bg-industrial-gray-50 border border-industrial-gray-300 p-8 rounded text-center hover:shadow-lg hover:border-primary-500 transition-all group block"
                >
                  <div className="h-16 flex items-center justify-center mx-auto mb-4">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={160}
                      height={64}
                      className="h-12 w-auto object-contain"
                    />
                  </div>
                  <h3 className="text-sm font-bold text-primary-900 group-hover:text-primary-600 transition-colors">
                    {partner.name}
                  </h3>
                  <p className="text-xs text-industrial-gray-500 mt-1">
                    {partner.tagline}
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Preview */}
      <section className="section-padding bg-industrial-gray-50">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary-900 mb-4">
                Industries Served
              </h2>
              <p className="text-base text-industrial-gray-700 max-w-3xl mx-auto">
                Serving 60+ major clients across pharmaceutical, chemical,
                manufacturing, and commercial sectors in Mumbai and surrounding
                regions.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              "Pharma & Life Sciences",
              "Chemical & Fertilizer",
              "Steel, Power & Petrochemical",
              "Semi-conductor",
              "Solar",
              "Commercial & Hospitality",
            ].map((industry, index) => (
              <ScrollReveal key={index} delay={index * 60}>
                <div className="bg-white border border-industrial-gray-300 p-4 rounded text-center hover:bg-primary-50 hover:border-primary-500 transition-all">
                  <p className="text-sm font-medium text-primary-900">
                    {industry}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/industries/"
              className="inline-flex items-center gap-2 text-primary-500 font-semibold hover:text-primary-600 transition-colors"
            >
              View All Industries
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
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-primary-900 text-white">
        <div className="container-wide">
          <ScrollReveal>
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Omniflow</h2>
              <p className="text-base text-primary-100 max-w-3xl">
                5+ years of team experience delivering energy-saving,
                water-saving solutions with immediate ROI.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "5+ Years Experience",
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
                title: "FM/UL Certified",
                description:
                  "Certified fire pump systems meeting international standards",
              },
            ].map((strength, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="bg-primary-800/50 backdrop-blur-sm border border-primary-700 p-6 rounded">
                  <h3 className="text-lg font-bold mb-2 text-accent-orange">
                    {strength.title}
                  </h3>
                  <p className="text-sm text-primary-100 leading-relaxed">
                    {strength.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/about/"
              className="inline-flex items-center gap-2 text-accent-yellow font-semibold hover:text-accent-yellow/80 transition-colors"
            >
              Learn More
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
        </div>
      </section>

      <CTASection />
    </main>
  );
}
