import Link from "next/link";
import { useTranslations } from "next-intl";

export default function ApproachIntro() {
  const t = useTranslations("ApproachIntro");
  return (
    <section className="py-20 px-6 md:px-16 bg-white">
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto">
          {/* Stefania section heading style: large bold + underline accent */}
          <h2 className="text-4xl md:text-5xl font-bold mb-12 relative text-black">
            {t("heading1")}{" "}
            <span className="text-black">{t("heading2")}</span>{" "}
            {t("heading3")}
            {/* Stefania pink underline accent */}
            <span
              className="absolute -bottom-2 left-0 w-24 h-1"
              style={{ background: "#FFD6E0" }}
            />
          </h2>
          <p className="text-lg mb-6 leading-relaxed text-gray-800">
            {t("description")}
          </p>
          <div className="flex gap-4 flex-wrap mt-8">
            <Link
              href="/free-automation-consultation"
              className="inline-flex items-center bg-black text-white px-6 py-2.5 rounded-full hover:bg-gray-800 transition-colors text-sm font-medium"
            >
              {t("cta")}
              <svg
                className="ml-2 h-4 w-4"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
