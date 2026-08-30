import { useTranslations } from "next-intl";

export const cases = [
  {
    industryKey: "case1Industry",
    headlineKey: "case1Headline",
    client: "Hoa Binh",
    authorKey: "case1Author",
    whatWeDidKeys: ["case1Did1", "case1Did2", "case1Did3"],
    quoteKey: "case1Quote",
    accentColor: "#FFD6E0",
  },
  {
    industryKey: "case2Industry",
    headlineKey: "case2Headline",
    client: "YS Corp",
    authorKey: "case2Author",
    whatWeDidKeys: ["case2Did1", "case2Did2", "case2Did3"],
    quoteKey: "case2Quote",
    accentColor: "#E0D6FF",
  },
  {
    industryKey: "case3Industry",
    headlineKey: "case3Headline",
    client: "WeGrid",
    authorKey: "case3Author",
    whatWeDidKeys: ["case3Did1", "case3Did2", "case3Did3"],
    quoteKey: "case3Quote",
    accentColor: "#C1F0DB",
  },
];

export default function CaseStudies() {
  const t = useTranslations("CaseStudies");
  return (
    <section id="case-studies" className="py-20 px-6 md:px-16 bg-white">
      <div className="container mx-auto">
        {/* Stefania-style section heading */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-2 relative inline-block text-black">
            {t("heading")}
            <span
              className="absolute -bottom-2 left-0 w-full h-1"
              style={{ background: "#C1F0DB" }}
            />
          </h2>
        </div>

        {/* Stefania card grid: each card has a block thumbnail area + text */}
        <div className="grid grid-cols-1 gap-8 md:gap-12">
          {cases.map((c) => (
            <article
              key={c.client}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition duration-300"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Left: accent color thumbnail — stefania style */}
                <div
                  className="md:w-1/4 rounded-lg flex items-center justify-center min-h-[120px] shrink-0"
                  style={{ background: c.accentColor + "55" }}
                  aria-hidden="true"
                >
                  <span className="text-3xl font-bold text-gray-600 opacity-60">
                    {c.client[0]}
                  </span>
                </div>

                {/* Right: content */}
                <div className="flex-1">
                  {/* Date / category row — stefania style */}
                  <div className="flex flex-wrap items-center gap-4 mb-3 text-sm text-gray-600">
                    <div className="flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M8 1a7 7 0 100 14A7 7 0 008 1z"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M8 4v4l3 2"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                        />
                      </svg>
                      {t(c.industryKey as never)}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2 text-black">
                    {t(c.headlineKey as never)}
                  </h3>

                  {/* What we did list */}
                  <div className="mb-4 text-gray-700 text-sm space-y-1">
                    {c.whatWeDidKeys.map((key) => (
                      <div key={key} className="flex items-start gap-2">
                        <svg
                          className="w-3.5 h-3.5 text-gray-500 shrink-0 mt-0.5"
                          viewBox="0 0 12 12"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2 6l2.5 2.5L10 3.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {t(key as never)}
                      </div>
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote
                    className="border-l-4 pl-4 py-1 text-sm text-gray-600 italic"
                    style={{ borderColor: c.accentColor }}
                  >
                    &ldquo;{t(c.quoteKey as never)}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-3 mt-4">
                    <div
                      className="w-8 h-8 rounded-full border bg-white/90 flex items-center justify-center text-xs font-bold text-gray-700 shadow-sm"
                      style={{ borderColor: c.accentColor }}
                      aria-hidden="true"
                    >
                      {c.client[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-black">
                        {t(c.authorKey as never)}
                      </p>
                      <p className="text-xs text-gray-500">{c.client}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
