"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { routing } from "@/i18n/routing";

const localeLabels: Record<string, string> = {
  en: "EN",
  ko: "KO",
  ja: "JA",
  vi: "VI",
};

export default function Navbar() {
  const t = useTranslations("Navbar");
  const router = useRouter();
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const langTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentLocale =
    routing.locales.find((loc) => pathname.startsWith(`/${loc}`)) ??
    routing.defaultLocale;

  const navLinks = [
    {
      label: t("services"),
      href: "#",
      dropdown: [
        { label: t("aiAutomation"), href: "/ai-automation" },
        { label: t("n8nAutomation"), href: "/n8n-automation" },
      ],
    },
    {
      label: t("results"),
      href: "#",
      dropdown: [
        { label: t("caseStudies"), href: "/case-studies" },
        { label: t("clientComments"), href: "/comments" },
      ],
    },
    { label: t("aboutUs"), href: "/about", dropdown: [] },
  ];

  const handleDropdownEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };
  const handleDropdownLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };
  const handleLangEnter = () => {
    if (langTimer.current) clearTimeout(langTimer.current);
    setLangOpen(true);
  };
  const handleLangLeave = () => {
    langTimer.current = setTimeout(() => setLangOpen(false), 150);
  };

  const switchLocale = (locale: string) => {
    const segments = pathname.split("/");
    const isLocalePrefix = routing.locales.includes(
      segments[1] as "en" | "ko" | "ja" | "vi"
    );
    if (isLocalePrefix) {
      segments[1] = locale;
    } else {
      segments.splice(1, 0, locale);
    }
    const newPath = segments.join("/") || "/";
    router.push(newPath);
    setLangOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="container mx-auto px-6 md:px-16">
        <div className="flex items-center justify-between h-16">
          {/* Logo — stefania style: bold text + optional image */}
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-black"
          >
            <Image
              src="/logo.png"
              alt="Anhmake"
              width={28}
              height={28}
              className="object-contain"
            />
            <span className="font-bold">Anhmake</span>
          </Link>

          {/* Desktop Nav — stefania style */}
          <nav className="hidden md:flex items-center gap-8" role="navigation">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() =>
                  link.dropdown.length > 0 && handleDropdownEnter(link.label)
                }
                onMouseLeave={handleDropdownLeave}
              >
                {link.dropdown.length > 0 ? (
                  <button
                    className="text-sm relative nav-link hover:text-gray-600 transition-colors flex items-center gap-1"
                    aria-expanded={openDropdown === link.label}
                    aria-haspopup="menu"
                  >
                    {link.label}
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${
                        openDropdown === link.label ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 6l4 4 4-4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    className="text-sm relative nav-link hover:text-gray-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                )}
                {link.dropdown.length > 0 && openDropdown === link.label && (
                  <div
                    role="menu"
                    className="absolute top-full left-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50"
                    onMouseEnter={() => handleDropdownEnter(link.label)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right side: lang + CTA */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language switcher — stefania pill style */}
            <div
              className="relative"
              onMouseEnter={handleLangEnter}
              onMouseLeave={handleLangLeave}
            >
              <button className="flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900 transition-colors border border-gray-200 rounded-full px-3 py-1.5">
                🌐 {localeLabels[currentLocale]}
                <svg
                  className={`w-3 h-3 transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 6l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              {langOpen && (
                <div
                  className="absolute top-full right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50"
                  onMouseEnter={handleLangEnter}
                  onMouseLeave={handleLangLeave}
                >
                  {routing.locales.map((locale) => (
                    <button
                      key={locale}
                      onClick={() => switchLocale(locale)}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-50 ${
                        locale === currentLocale
                          ? "font-bold text-black"
                          : "text-gray-700"
                      }`}
                    >
                      {locale === "en" && "🇺🇸 English"}
                      {locale === "ko" && "🇰🇷 한국어"}
                      {locale === "ja" && "🇯🇵 日本語"}
                      {locale === "vi" && "🇻🇳 Tiếng Việt"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTA — stefania black pill button */}
            <Link
              href="/free-automation-consultation"
              className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              {t("freeConsultation")}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg
                className="w-6 h-6"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 4l12 12M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 6h14M3 10h14M3 14h14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav
            className="md:hidden py-4 border-t border-gray-100 bg-white absolute top-full left-0 w-full shadow-lg px-6"
            role="navigation"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <div key={link.label} className="py-1">
                  <Link
                    href={link.href}
                    className="block py-2 text-sm font-medium text-gray-800 hover:text-gray-600"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
              {/* Mobile lang */}
              <div className="pt-2 pb-1">
                <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">
                  Language
                </p>
                <div className="flex gap-2 flex-wrap">
                  {routing.locales.map((locale) => (
                    <button
                      key={locale}
                      onClick={() => {
                        switchLocale(locale);
                        setMobileOpen(false);
                      }}
                      className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                        locale === currentLocale
                          ? "bg-black text-white border-black"
                          : "text-gray-700 border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      {locale === "en" && "🇺🇸 EN"}
                      {locale === "ko" && "🇰🇷 KO"}
                      {locale === "ja" && "🇯🇵 JA"}
                      {locale === "vi" && "🇻🇳 VI"}
                    </button>
                  ))}
                </div>
              </div>
              <Link
                href="/free-automation-consultation"
                className="block w-full text-center bg-black text-white px-6 py-3 rounded-full text-sm font-medium"
                onClick={() => setMobileOpen(false)}
              >
                {t("freeConsultation")}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
