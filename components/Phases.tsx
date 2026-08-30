import { useTranslations } from "next-intl";

const phaseColors = ["#FFD6E0", "#E0D6FF", "#C1F0DB", "#FFD6E0"];

const phaseKeys = [
  {
    number: "01",
    titleKey: "phase01Title",
    descKey: "phase01Desc",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "02",
    titleKey: "phase02Title",
    descKey: "phase02Desc",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path
          d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    number: "03",
    titleKey: "phase03Title",
    descKey: "phase03Desc",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "04",
    titleKey: "phase04Title",
    descKey: "phase04Desc",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function Phases() {
  const t = useTranslations("Phases");
  return (
    <section className="py-20 px-6 md:px-16 bg-gray-50">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {phaseKeys.map((phase, idx) => (
            <article
              key={phase.number}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Stefania: number badge + icon row */}
              <div className="flex items-center gap-3 mb-4">
                {/* Pastel icon circle — stefania style */}
                <div
                  className="w-8 h-8 rounded-full border bg-white/90 text-gray-700 flex items-center justify-center shadow-sm shrink-0"
                  style={{ borderColor: phaseColors[idx], background: phaseColors[idx] + "33" }}
                >
                  {phase.icon}
                </div>
                <span className="inline-block bg-gray-200 text-gray-700 px-4 py-1 rounded-full text-sm font-medium">
                  {t("phase")} {phase.number}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-black">
                {t(
                  phase.titleKey as
                    | "phase01Title"
                    | "phase02Title"
                    | "phase03Title"
                    | "phase04Title"
                )}
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm">
                {t(
                  phase.descKey as
                    | "phase01Desc"
                    | "phase02Desc"
                    | "phase03Desc"
                    | "phase04Desc"
                )}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
