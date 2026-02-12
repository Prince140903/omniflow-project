"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/data/navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [partnersDropdownOpen, setPartnersDropdownOpen] = useState(false);
  const [mobilePartnersOpen, setMobilePartnersOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Split: left 4 (Home, About, Products, Partners), right 3 + CTA
  const leftNav = mainNavigation.slice(0, 4);
  const rightNav = mainNavigation.slice(4, 7);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    const path = href.split("#")[0];
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  const renderNavItem = (
    item: (typeof mainNavigation)[number],
    side: "left" | "right"
  ) => {
    if (item.children) {
      return (
        <div
          key={item.name}
          className="relative"
          onMouseEnter={() => setPartnersDropdownOpen(true)}
          onMouseLeave={() => setPartnersDropdownOpen(false)}
        >
          <Link
            href={item.href}
            className={`inline-flex items-center gap-1 px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap ${
              isActive(item.href)
                ? "text-primary-500"
                : "text-industrial-gray-700 hover:text-primary-500"
            }`}
          >
            {item.name}
            <svg
              className={`w-3 h-3 transition-transform duration-200 ${
                partnersDropdownOpen ? "rotate-180" : ""
              }`}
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
          </Link>

          {partnersDropdownOpen && (
            <div
              className={`absolute ${
                side === "left" ? "left-0" : "right-0"
              } top-full pt-1 z-50`}
            >
              <div className="bg-white shadow-xl rounded-lg border border-industrial-gray-200 py-2 min-w-[260px]">
                {item.children.map((child) => (
                  <Link
                    key={child.name}
                    href={child.href}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-industrial-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                  >
                    <span className="w-2 h-2 bg-accent-yellow rounded-full flex-shrink-0"></span>
                    {child.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item.name}
        href={item.href}
        className={`px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap ${
          isActive(item.href)
            ? "text-primary-500"
            : "text-industrial-gray-700 hover:text-primary-500"
        }`}
      >
        {item.name}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top Info Bar */}
      <div
        className={`bg-primary-900 border-b border-primary-800 transition-all duration-300 ${
          scrolled ? "h-0 overflow-hidden opacity-0" : "h-auto opacity-100"
        }`}
      >
        <div className="container-wide">
          <div className="flex items-center justify-between py-2 text-xs text-primary-200">
            <div className="hidden sm:flex items-center gap-5">
              <a
                href="tel:+919324265310"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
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
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                +91 93242 65310
              </a>
              <a
                href="mailto:info@omniflowtech.com"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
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
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                info@omniflowtech.com
              </a>
            </div>
            <div className="flex items-center gap-1.5 text-primary-300 ml-auto">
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
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Mumbai, India
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`bg-white border-b transition-shadow duration-300 ${
          scrolled
            ? "shadow-lg border-industrial-gray-200"
            : "border-industrial-gray-100"
        }`}
      >
        <div className="container-wide">
          <div className="relative h-16 flex items-center">
            {/* Left Navigation - Desktop */}
            <div className="hidden lg:flex flex-1 items-center justify-end gap-0.5">
              {leftNav.map((item) => renderNavItem(item, "left"))}
            </div>

            {/* Center Spacer - Desktop */}
            <div className="hidden lg:block w-36 xl:w-44 flex-shrink-0" />

            {/* Right Navigation - Desktop */}
            <div className="hidden lg:flex flex-1 items-center justify-start gap-0.5">
              {rightNav.map((item) => renderNavItem(item, "right"))}
              <Link
                href="/contact/"
                className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 bg-accent-orange text-white text-[13px] xl:text-sm font-semibold rounded transition-all hover:bg-accent-red hover:scale-105"
              >
                Get a Quote
              </Link>
            </div>

            {/* Center Logo - Overhangs below nav on desktop */}
            <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-0 z-20 flex-shrink-0">
              <Link href="/" className="block">
                <div
                  className={`bg-white lg:rounded-b-2xl lg:shadow-lg transition-all duration-300 ${
                    scrolled
                      ? "py-1 lg:pt-1 lg:pb-2 px-2 lg:px-5"
                      : "py-1 lg:pt-2 lg:pb-5 px-2 lg:px-6"
                  }`}
                >
                  <Image
                    src="/images/Omniflow_logo.png"
                    alt="Omniflow Technologies"
                    width={160}
                    height={100}
                    className={`w-auto object-contain transition-all duration-300 ${
                      scrolled ? "h-10 lg:h-12" : "h-10 lg:h-[68px]"
                    }`}
                    priority
                  />
                </div>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden ml-auto">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-industrial-gray-700 hover:text-primary-600 rounded-md"
                aria-label="Toggle menu"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-industrial-gray-100">
            <div className="container-wide">
              {mainNavigation.map((item) =>
                item.children ? (
                  <div key={item.name}>
                    <button
                      onClick={() =>
                        setMobilePartnersOpen(!mobilePartnersOpen)
                      }
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-md transition-colors ${
                        isActive(item.href)
                          ? "text-primary-600 bg-primary-50"
                          : "text-industrial-gray-700 hover:text-primary-600 hover:bg-primary-50"
                      }`}
                    >
                      {item.name}
                      <svg
                        className={`w-4 h-4 transition-transform ${
                          mobilePartnersOpen ? "rotate-180" : ""
                        }`}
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
                    </button>
                    {mobilePartnersOpen && (
                      <div className="ml-4 border-l-2 border-primary-200 pl-4 my-1">
                        <Link
                          href={item.href}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-industrial-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-md"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          All Partners
                        </Link>
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-industrial-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-md"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <span className="w-1.5 h-1.5 bg-accent-yellow rounded-full flex-shrink-0"></span>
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
                    className={`block px-4 py-2.5 text-sm font-medium rounded-md transition-colors ${
                      isActive(item.href)
                        ? "text-primary-600 bg-primary-50"
                        : "text-industrial-gray-700 hover:text-primary-600 hover:bg-primary-50"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              )}

              <div className="mt-3 pt-3 border-t border-industrial-gray-100 px-4 space-y-2">
                <a
                  href="tel:+919324265310"
                  className="flex items-center gap-2 text-sm text-industrial-gray-600 hover:text-primary-600"
                >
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
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  +91 93242 65310
                </a>
                <a
                  href="mailto:info@omniflowtech.com"
                  className="flex items-center gap-2 text-sm text-industrial-gray-600 hover:text-primary-600"
                >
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
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  info@omniflowtech.com
                </a>
              </div>

              <Link
                href="/contact/"
                className="block mx-4 mt-3 px-4 py-2.5 bg-accent-orange text-white text-sm font-semibold text-center rounded hover:bg-accent-red"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
