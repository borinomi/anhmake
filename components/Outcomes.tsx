import Link from "next/link";
import { useTranslations } from "next-intl";

const rowKeys = [
  { problemKey: "row1Problem", solutionKey: "row1Solution", outcomeKey: "row1Outcome" },
  { problemKey: "row2Problem", solutionKey: "row2Solution", outcomeKey: "row2Outcome" },
  { problemKey: "row3Problem", solutionKey: "row3Solution", outcomeKey: "row3Outcome" },
  { problemKey: "row4Problem", solutionKey: "row4Solution", outcomeKey: "row4Outcome" },
  { problemKey: "row5Problem", solutionKey: "row5Solution", outcomeKey: "row5Outcome" },
  { problemKey: "row6Problem", solutionKey: "row6Solution", outcomeKey: "row6Outcome" },
  { problemKey: "row7Problem", solutionKey: "row7Solution", outcomeKey: "row7Outcome" },
];

export default function Outcomes() {
  const t = useTranslations("Outcomes");
  return (
    <section className="py-20 px-6 md:px-16 bg-white">
      <div className="container mx-auto">
        {/* Stefania section heading */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 relative inline-block text-black">
            {t("heading1")}{" "}
            <span className="text-black">{t("heading2")}</span>
            <span
              className="absolute -bottom-2 left-0 w-full h-1"
              style={{ background: "#FFD6E0" }}
            />
          </h2>
        </div>

        {/* Stefania-style: clean table with subtle styling */}
        <div className="overflow-x-auto mt-6">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t("colProblems")}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t("colSolutions")}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t("colOutcomes")}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {rowKeys.map((row, i) => (
                <tr key={i}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {t(row.problemKey as never)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {t(row.solutionKey as never)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {t(row.outcomeKey as never)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10">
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
    </section>
  );
}
