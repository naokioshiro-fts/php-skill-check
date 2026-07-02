import { CategoryScore } from "@/types";

interface Props {
  scores: CategoryScore[];
}

const BAR_COLORS = [
  "bg-indigo-500",
  "bg-blue-500",
  "bg-green-500",
  "bg-orange-500",
  "bg-purple-500",
  "bg-pink-500",
];

export default function CategoryBar({ scores }: Props) {
  return (
    <div className="space-y-3">
      {scores.map((s, i) => (
        <div key={s.category}>
          <div className="flex justify-between text-sm mb-1">
            <span className="font-medium text-gray-700">{s.category}</span>
            <span className="text-gray-500">
              {s.correct}/{s.total} ({s.percentage}%)
            </span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${BAR_COLORS[i % BAR_COLORS.length]}`}
              style={{ width: `${s.percentage}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
