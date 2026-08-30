import Image from "next/image";
import { useTranslations } from "next-intl";

const badges = [
  { logo: "/logo-n8n.png", alt: "n8n", label: "n8n Expert Agency" },
  { logo: "/logo.png", alt: "Anhmake", label: "Anhmake" },
];

export const stats = [
  { value: "350+", key: "workflows" },
  { value: "30+", key: "clients" },
  { value: "10k+", key: "hours" },
];

export default function StatsBar() {
  const t = useTranslations("StatsBar");
  return (
    <section className="py-10 px-6 md:px-16 bg-gray-100 print:hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logos */}
          <div className="flex items-center gap-6">
            {badges.map((badge) => (
              <div
                key={badge.label}
                className="w-10 h-10 rounded-full border bg-white/90 flex items-center justify-center shadow-sm hover:scale-105 transition-all"
              >
                <Image
                  src={badge.logo}
                  alt={badge.alt}
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-10 bg-gray-300" />
          <div className="block md:hidden w-full h-px bg-gray-300" />

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-10 flex-1">
            {stats.map((stat, i) => (
              <div key={stat.key} className="flex items-center gap-10">
                <div className="text-center">
                  <p className="text-2xl font-bold text-black">{stat.value}</p>
                  <p className="text-sm text-gray-600">
                    {t(stat.key as "workflows" | "clients" | "hours")}
                  </p>
                </div>
                {i < stats.length - 1 && (
                  <div className="hidden sm:block w-px h-8 bg-gray-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
