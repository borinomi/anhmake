"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";

const socialLinks = [
  {
    label: "Twitter / X",
    href: "https://x.com/anhmakecom",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.726-8.84L1.254 2.25H8.08l4.259 5.631L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@anhkim_kr",
    icon: (
      <svg viewBox="0 0 192 192" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M141.537 88.988a66.667 66.667 0 0 0-2.518-1.143c-1.482-27.307-16.403-42.94-41.457-43.1h-.34c-14.986 0-27.449 6.396-35.12 18.036l13.779 9.452c5.73-8.695 14.724-10.548 21.348-10.548h.229c8.249.053 14.474 2.452 18.503 7.129 2.932 3.405 4.893 8.111 5.864 14.05-7.314-1.243-15.224-1.626-23.68-1.14-23.82 1.371-39.134 15.264-38.105 34.568.522 9.792 5.4 18.216 13.735 23.719 7.047 4.652 16.124 6.927 25.557 6.412 12.458-.683 22.231-5.436 29.049-14.127 5.178-6.6 8.453-15.153 9.899-25.93 5.937 3.583 10.337 8.298 12.767 13.966 4.132 9.635 4.373 25.468-8.546 38.376-11.319 11.308-24.925 16.2-45.488 16.351-22.809-.169-40.06-7.484-51.275-21.742C35.236 139.966 29.808 120.682 29.605 96c.203-24.682 5.63-43.966 16.133-57.317C56.954 24.425 74.204 17.11 97.013 16.94c22.975.17 40.526 7.52 52.171 21.847 5.71 7.026 10.015 15.86 12.853 26.162l16.147-4.308c-3.44-12.68-8.853-23.606-16.219-32.668C147.036 9.607 125.205.195 97.07 0h-.113C68.882.194 47.292 9.642 32.788 28.08 19.882 44.485 13.224 67.315 13.001 95.932L13 96v.067c.224 28.617 6.882 51.447 19.788 67.854C47.292 182.358 68.882 191.806 96.957 192h.113c24.96-.173 42.554-6.708 57.048-21.189 18.963-18.949 18.392-42.692 12.142-57.27-4.484-10.454-13.033-18.945-24.723-24.553Zm-43.23 40.604c-10.44.588-21.286-4.098-21.82-14.135-.397-7.442 5.296-15.746 22.461-16.735 1.966-.114 3.895-.169 5.79-.169 6.235 0 12.068.606 17.37 1.765-1.978 24.702-13.58 28.713-23.8 29.274Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:contact@anhmake.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const t = useTranslations("Footer");
  return (
    /* Stefania footer style: py-10 px-6 bg-gray-100 */
    <footer className="py-10 px-6 md:px-16 bg-gray-100 text-gray-800 print:hidden">
      <div className="container mx-auto">
        {/* Social row */}
        <div className="flex flex-col items-center mb-6">
          <div className="flex space-x-4 mb-6">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target={
                  social.href !== "#" && !social.href.startsWith("mailto")
                    ? "_blank"
                    : undefined
                }
                rel={
                  social.href !== "#" && !social.href.startsWith("mailto")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="w-10 h-10 rounded-full border bg-white/90 text-gray-700 flex items-center justify-center transition-all hover:scale-105 shadow-sm"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="border-t border-gray-200 mt-4 pt-6 text-center text-gray-600">
          <p className="text-sm">
            &copy; 2025 Anhmake. {t("rights")}
          </p>
          <div className="flex items-center justify-center gap-6 mt-3">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-black text-base"
            >
              <Image
                src="/logo.png"
                alt="Anhmake"
                width={24}
                height={24}
                className="object-contain"
              />
              Anhmake
            </Link>
            <span className="text-gray-400">|</span>
            <Link
              href="/privacy-policy"
              className="text-xs text-gray-500 hover:text-gray-800 transition-colors"
            >
              {t("privacy")}
            </Link>
            <Link
              href="/terms-conditions"
              className="text-xs text-gray-500 hover:text-gray-800 transition-colors"
            >
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
