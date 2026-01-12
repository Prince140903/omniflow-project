import Image from "next/image";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Video with Overlay */}
        <div className="absolute inset-0">
          {/* Video Background */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source
              src="https://armstronginternational.in/wp-content/uploads/arm-header.mp4"
              type="video/mp4"
            />
          </video>
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/25 via-primary-900/20 to-primary-900/25"></div>
        </div>

        {/* Content */}
        <div className="container-wide relative z-10 py-24 md:py-32">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              Transforming Industrial
              <br />
              Challenges Into Real-World
              <br />
              Solutions
            </h1>
            <p className="text-lg md:text-xl text-primary-100 mb-10 leading-relaxed max-w-2xl">
              Discover cutting-edge pump and water treatment solutions designed
              to enhance sustainability and drive industry growth, ensuring a
              healthier world for generations to come.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-accent-yellow hover:bg-accent-yellow/90 text-primary-900 font-semibold px-8 py-4 rounded transition-all hover:scale-105"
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
              </a>
              <button className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded border border-white/30 transition-all hover:scale-105">
                <span className="w-10 h-10 bg-accent-yellow rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-primary-900 ml-0.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                Watch Video
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Content */}
            <div>
              <h2 className="text-3xl font-bold text-primary-900 mb-6">
                About Omniflow
              </h2>
              <p className="text-base text-industrial-gray-700 leading-relaxed mb-4">
                At Omniflow, our passion is to explore energy saving, water
                saving and space saving opportunities in the industry, thus
                reducing the footprint on the earth. Though established in 2020,
                the team here has a vast experience of more than 25 years in the
                industrial market.
              </p>
              <p className="text-base text-industrial-gray-700 leading-relaxed mb-6">
                We are authorized distributors for Armstrong Pumps, LEO Pumps,
                and March Pumpen. To cater to our clients faster, we have set up
                a strong service team and keep stock of critical spares for
                faster service.
              </p>

              {/* Key Facts */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-industrial-gray-300 p-4 rounded">
                  <h3 className="font-semibold text-primary-900 mb-1">
                    Established
                  </h3>
                  <p className="text-sm text-industrial-gray-600">March 2020</p>
                </div>
                <div className="border border-industrial-gray-300 p-4 rounded">
                  <h3 className="font-semibold text-primary-900 mb-1">
                    Experience
                  </h3>
                  <p className="text-sm text-industrial-gray-600">25+ Years</p>
                </div>
                <div className="border border-industrial-gray-300 p-4 rounded">
                  <h3 className="font-semibold text-primary-900 mb-1">
                    Certifications
                  </h3>
                  <p className="text-sm text-industrial-gray-600">
                    FM/UL Certified
                  </p>
                </div>
                <div className="border border-industrial-gray-300 p-4 rounded">
                  <h3 className="font-semibold text-primary-900 mb-1">
                    Location
                  </h3>
                  <p className="text-sm text-industrial-gray-600">
                    Mumbai, India
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Image/Visual */}
            <div className="space-y-4">
              <div className="h-64 rounded-lg flex items-center justify-center">
                <Image
                  src="/images/facility.webp"
                  alt="Omniflow Technologies"
                  width={300}
                  height={100}
                  className="h-60 w-auto"
                  priority
                />
              </div>
              <div className="bg-primary-50 border border-primary-200 p-6 rounded-lg">
                <h3 className="font-bold text-primary-900 mb-3">Our Mission</h3>
                <p className="text-sm text-industrial-gray-700 leading-relaxed">
                  To explore energy saving, water saving and space saving
                  opportunities in the industry, thus reducing the footprint on
                  the earth through innovative pump and water treatment
                  solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="products" className="section-padding bg-industrial-gray-50">
        <div className="container-wide">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-primary-900 mb-4">
              Products & Solutions
            </h2>
            <p className="text-base text-industrial-gray-700 max-w-3xl">
              Authorized distributor for leading global manufacturers, providing
              comprehensive pump systems and water treatment solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service Cards */}
            {[
              {
                title: "Armstrong Pumps",
                description:
                  "Fire and HVAC applications with Design Envelope VFD technology. Maintenance-free, no bearings, reduced installation cost. FM/UL certified fire pump systems.",
              },
              {
                title: "Sealless Chemical Pumps",
                description:
                  "March Pumpen German-engineered magnetic coupled pumps. Leak-free chemical mag drive pumps for safe handling of corrosive and hazardous fluids.",
              },
              {
                title: "LEO Plumbing Solutions",
                description:
                  "Comprehensive plumbing solutions including submersible sewage pumps for residential and commercial applications.",
              },
              {
                title: "Water Filtration Systems",
                description:
                  "Automatic self-cleaning filters (screen & disc type) with more than 95% water savings. Membrane and micro filtration solutions.",
              },
              {
                title: "STP Plants",
                description:
                  "Sewage treatment plants for industrial and commercial applications with advanced water recycling capabilities.",
              },
              {
                title: "Plant Manager Systems",
                description:
                  "Armstrong containerized fire/HVAC systems with sensorless technology for optimum energy savings and immediate ROI.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white border border-industrial-gray-300 p-6 rounded hover:shadow-lg hover:border-primary-500 transition-all group"
              >
                <h3 className="text-lg font-bold text-primary-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-industrial-gray-700 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="section-padding bg-white">
        <div className="container-wide">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-primary-900 mb-4">
              Industries Served
            </h2>
            <p className="text-base text-industrial-gray-700 max-w-3xl">
              Serving 60+ major clients across pharmaceutical, chemical,
              manufacturing, and FMCG sectors in Mumbai and surrounding regions.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              "Pharmaceutical",
              "Chemical Manufacturing",
              "FMCG",
              "Healthcare",
              "Steel & Metal",
              "Specialty Chemicals",
              "Biotechnology",
              "Food Processing",
              "Textiles",
              "Paper & Pulp",
              "Automotive",
              "Electronics",
            ].map((industry, index) => (
              <div
                key={index}
                className="bg-industrial-gray-50 border border-industrial-gray-300 p-4 rounded text-center hover:bg-primary-50 hover:border-primary-500 transition-all"
              >
                <p className="text-sm font-medium text-primary-900">
                  {industry}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="section-padding bg-primary-900 text-white">
        <div className="container-wide">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Omniflow</h2>
            <p className="text-base text-primary-100 max-w-3xl">
              25+ years of team experience delivering energy-saving,
              water-saving solutions with immediate ROI.
            </p>
          </div>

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

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-industrial-gray-50">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-primary-900 mb-6">
                Get In Touch
              </h2>
              <p className="text-base text-industrial-gray-700 mb-8 leading-relaxed">
                Contact our team to discuss your pump and water treatment
                requirements. We provide comprehensive consultation and custom
                solutions for your specific needs.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded flex items-center justify-center flex-shrink-0">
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
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary-900 mb-1">
                      Phone
                    </h3>
                    <p className="text-industrial-gray-700">+91 93242 65310</p>
                    <p className="text-industrial-gray-700">+91 96378 00501</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded flex items-center justify-center flex-shrink-0">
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
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary-900 mb-1">
                      Email
                    </h3>
                    <p className="text-industrial-gray-700">
                      info@omniflowtech.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded flex items-center justify-center flex-shrink-0">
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
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary-900 mb-1">
                      Address
                    </h3>
                    <p className="text-industrial-gray-700">
                      235, Ecstasy Business Park
                      <br />
                      J.S.D. Road, Mulund (W)
                      <br />
                      Mumbai 400080
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="bg-white border border-industrial-gray-300 p-8 rounded-lg">
              <h3 className="text-xl font-bold text-primary-900 mb-6">
                Send us a message
              </h3>
              <form className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-industrial-gray-700 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-industrial-gray-700 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-industrial-gray-700 mb-2"
                  >
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-industrial-gray-700 mb-2"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-industrial-gray-700 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-4 py-2 border border-industrial-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent-orange hover:bg-accent-red text-white font-semibold px-6 py-3 rounded transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
