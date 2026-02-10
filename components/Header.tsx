"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/data/navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [partnersDropdownOpen, setPartnersDropdownOpen] = useState(false);
  const [mobilePartnersOpen, setMobilePartnersOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    const path = href.split("#")[0];
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <header className="bg-primary-900 text-white sticky top-0 z-50 border-b border-primary-800">
      <nav className="container-wide">
        <div className="flex items-center justify-between h-[80px]">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/omiflow_logo.png"
                alt="Omniflow Technologies"
                width={300}
                height={100}
                className="h-18 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {mainNavigation.map((item) =>
              item.children ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setPartnersDropdownOpen(true)}
                  onMouseLeave={() => setPartnersDropdownOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 px-4 py-2 text-sm font-medium rounded transition-colors ${
                      isActive(item.href)
                        ? "text-white bg-primary-800"
                        : "text-primary-100 hover:text-white hover:bg-primary-800"
                    }`}
                  >
                    {item.name}
                    <svg
                      className={`w-4 h-4 transition-transform ${partnersDropdownOpen ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </Link>

                  {partnersDropdownOpen && (
                    <div className="absolute top-full left-0 bg-white shadow-lg rounded border border-industrial-gray-200 py-2 min-w-[260px] z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-industrial-gray-700 hover:bg-primary-50 hover:text-primary-900 transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                    isActive(item.href)
                      ? "text-white bg-primary-800"
                      : "text-primary-100 hover:text-white hover:bg-primary-800"
                  }`}
                >
                  {item.name}
                </Link>
              )
            )}
            <Link
              href="/contact/"
              className="ml-4 px-5 py-2 bg-accent-orange text-white text-sm font-semibold rounded hover:bg-accent-red transition-colors"
            >
              Call Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-primary-100 hover:text-white hover:bg-primary-800 rounded"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-primary-800">
            {mainNavigation.map((item) =>
              item.children ? (
                <div key={item.name}>
                  <button
                    onClick={() => setMobilePartnersOpen(!mobilePartnersOpen)}
                    className={`w-full flex items-center justify-between px-4 py-2 text-sm rounded transition-colors ${
                      isActive(item.href)
                        ? "text-white bg-primary-800"
                        : "text-primary-100 hover:text-white hover:bg-primary-800"
                    }`}
                  >
                    {item.name}
                    <svg
                      className={`w-4 h-4 transition-transform ${mobilePartnersOpen ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {mobilePartnersOpen && (
                    <div className="ml-4 border-l border-primary-700 pl-4">
                      <Link
                        href={item.href}
                        className="block px-4 py-2 text-sm text-primary-200 hover:text-white hover:bg-primary-800 rounded"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        All Partners
                      </Link>
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-primary-200 hover:text-white hover:bg-primary-800 rounded"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-4 py-2 text-sm rounded transition-colors ${
                    isActive(item.href)
                      ? "text-white bg-primary-800"
                      : "text-primary-100 hover:text-white hover:bg-primary-800"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            )}
            <Link
              href="/contact/"
              className="block mx-4 mt-2 px-4 py-2 bg-accent-orange text-white text-sm font-semibold text-center rounded hover:bg-accent-red"
              onClick={() => setMobileMenuOpen(false)}
            >
              Call Us
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
