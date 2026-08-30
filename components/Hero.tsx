import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");
  return (
    <section className="pt-32 pb-20 px-6 md:px-16 min-h-screen flex items-center relative bg-white">
      {/* Single-column centered layout */}
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-6 text-black">
          {t("heading1")}{" "}
          <span
            className="inline-block"
            style={{
              backgroundImage:
                "linear-gradient(to right, #FFD6E0, #E0D6FF, #C1F0DB)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {t("heading2")}
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-800 mb-8 leading-relaxed">
          {t("subtext")}
        </p>
        <div className="flex flex-wrap gap-4 mt-8">
          <Link
            href="/free-automation-consultation"
            className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition-colors font-medium"
          >
            {t("cta")}
          </Link>
          <Link
            href="/case-studies"
            className="border border-black px-8 py-3 rounded-full hover:bg-gray-50 transition-colors font-medium text-black"
          >
            케이스 스터디
          </Link>
        </div>
      </div>

      {/* Stefania scroll indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
        <svg
          className="h-8 w-8 text-gray-400 cursor-pointer animate-bounce"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 5v14M5 12l7 7 7-7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
