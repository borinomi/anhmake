import { useTranslations } from "next-intl";

const pointKeys = [
  { titleKey: "point1Title", bodyKey: "point1Body", accent: "#FFD6E0" },
  { titleKey: "point2Title", bodyKey: "point2Body", accent: "#E0D6FF" },
  { titleKey: "point3Title", bodyKey: "point3Body", accent: "#C1F0DB" },
  { titleKey: "point4Title", bodyKey: "point4Body", accent: "#FFD6E0" },
];

export default function WhyUs() {
  const t = useTranslations("WhyUs");
  return (
    <section className="py-20 px-6 md:px-16 bg-gray-50">
      <div className="container mx-auto">
        {/* About section layout — stefania style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: heading */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-12 relative text-black">
              {t("heading1")}{" "}
              <span className="text-black">{t("heading2")}</span>{" "}
              {t("heading3")}
              <span
                className="absolute -bottom-2 left-0 w-24 h-1"
                style={{ background: "#E0D6FF" }}
              />
            </h2>
          </div>

          {/* Right: points in a 2x2 grid — stefania card style */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pointKeys.map((point, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Stefania: pastel circle icon */}
                <div
                  className="w-6 h-6 rounded-full mb-3 flex items-center justify-center"
                  style={{ background: point.accent }}
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    className="w-3 h-3 text-gray-700"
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
                </div>
                <h3 className="text-xl font-bold mb-4 text-black">
                  {t(point.titleKey as never)}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {t(point.bodyKey as never)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
