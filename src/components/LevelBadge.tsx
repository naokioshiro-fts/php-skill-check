interface Props {
  level: number;
}

const COLORS: Record<number, string> = {
  1: "bg-gray-100 text-gray-700 border-gray-300",
  2: "bg-blue-100 text-blue-700 border-blue-300",
  3: "bg-green-100 text-green-700 border-green-300",
  4: "bg-orange-100 text-orange-700 border-orange-300",
  5: "bg-purple-100 text-purple-700 border-purple-300",
};

export default function LevelBadge({ level }: Props) {
  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 font-bold text-lg ${COLORS[level]}`}>
      {"★".repeat(level)}{"☆".repeat(5 - level)}
      <span>Lv.{level}</span>
    </div>
  );
}
