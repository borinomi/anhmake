const rowOne = [
  "위그리드",
  "UBND Tỉnh Tây Ninh",
  "Hoa Binh",
  "YS Corp",
  "Bespin Global",
  "Kamhing",
];

// Stefania: rotating pastel dots for each item
const dotColors = ["#FFD6E0", "#E0D6FF", "#C1F0DB", "#FFD6E0", "#E0D6FF", "#C1F0DB"];

function MarqueeRow({
  items,
  direction,
}: {
  items: string[];
  direction: "left" | "right";
}) {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden w-full">
      <div
        className={`flex gap-4 w-max ${
          direction === "left"
            ? "animate-marquee-left"
            : "animate-marquee-right"
        }`}
        aria-hidden="true"
      >
        {doubled.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-800 shrink-0 shadow-sm whitespace-nowrap"
          >
            {/* Stefania: rotating pastel dot */}
            <span
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{ background: dotColors[i % dotColors.length] }}
            />
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ClientMarquee() {
  return (
    <section className="py-16 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-16 mb-8 text-center">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-2">
          Trusted by
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-black">
          30+ Clients Trust Anhmake
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        <ul className="sr-only">
          {rowOne.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <MarqueeRow items={rowOne} direction="left" />
      </div>
    </section>
  );
}
