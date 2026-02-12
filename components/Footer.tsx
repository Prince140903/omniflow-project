import Link from "next/link";
import Image from "next/image";
import { footerQuickLinks, footerLegalLinks } from "@/data/navigation";
import { partners } from "@/data/partners";

export default function Footer() {
  return (
    <footer className="bg-industrial-gray-900 text-industrial-gray-300 border-t border-industrial-gray-800">
      <div className="container-wide py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Image
                src="/images/Omniflow_logo.png"
                alt="Omniflow Technologies"
                width={200}
                height={70}
                className="h-14 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-sm leading-relaxed mb-4 max-w-md">
              Our passion is to explore energy saving, water saving and space saving
              opportunities in the industry, thus reducing the footprint on the earth.
            </p>
            <div className="text-sm space-y-1">
              <p className="text-white font-medium">Authorized Distributor:</p>
              <p className="text-industrial-gray-400">
                Armstrong Pumps &bull; LEO Pumps &bull; March Pumpen
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {footerQuickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Our Partners
            </h3>
            <ul className="space-y-2 text-sm">
              {partners.map((partner) => (
                <li key={partner.id}>
                  <Link
                    href={`/partners/#${partner.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {partner.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <div className="text-industrial-gray-400">Phone:</div>
                <div className="text-white">+91 93242 65310</div>
                <div className="text-white">+91 96378 00501</div>
              </li>
              <li>
                <div className="text-industrial-gray-400">Email:</div>
                <div className="text-white">info@omniflowtech.com</div>
              </li>
              <li>
                <div className="text-industrial-gray-400">Address:</div>
                <div className="text-white">
                  235, Ecstasy Business Park
                  <br />
                  J.S.D. Road, Mulund (W)
                  <br />
                  Mumbai 400080
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-industrial-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-industrial-gray-500">
            <p>
              &copy; {new Date().getFullYear()} Omniflow Technologies. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              {footerLegalLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
