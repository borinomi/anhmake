import Link from "next/link";
import { useTranslations } from "next-intl";

export default function FinalCTA() {
  const t = useTranslations("FinalCTA");
  return (
    /* Stefania Contact section style: white card centered on light background */
    <section className="py-20 px-6 md:px-16 bg-gray-50">
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-black">
            {t("heading")}
          </h2>
          <p className="text-lg mb-8 text-gray-700">
            {t("subtitle")}
          </p>
          <div className="space-y-6 mb-8">
            {/* Contact detail — stefania style with rounded icon */}
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full border bg-white/90 text-gray-700 flex items-center justify-center mr-5 shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                  <path d="M3 8l9 6 9-6M5 6h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-lg">contact@anhmake.com</span>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full border bg-white/90 text-gray-700 flex items-center justify-center mr-5 shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
              <span className="text-lg">Seoul, South Korea</span>
            </div>
          </div>
          <Link
            href="/free-automation-consultation"
            className="inline-flex items-center bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition-colors font-medium"
          >
            {t("cta")}
            <svg className="ml-2 h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <p className="mt-4 text-sm text-gray-500">{t("note")}</p>
        </div>
      </div>
    </section>
  );
}
