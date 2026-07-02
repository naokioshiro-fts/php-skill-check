import Link from "next/link";

const LEVEL_ITEMS = [
  { icon: "📘", label: "Lv.1 入門", desc: "変数・演算子・制御構文" },
  { icon: "📗", label: "Lv.2 初級", desc: "関数・配列・文字列操作" },
  { icon: "📙", label: "Lv.3 中級", desc: "OOP・クラス設計" },
  { icon: "📕", label: "Lv.4 上級", desc: "DB・セキュリティ" },
  { icon: "🏆", label: "Lv.5 エキスパート", desc: "高度機能・設計パターン" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-lg w-full space-y-8">
        <div className="text-center space-y-3">
          <div className="text-6xl">🐘</div>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            PHP スキル診断
          </h1>
          <p className="text-gray-500 text-base">
            20問のクイズに答えて、あなたのPHPスキルを
            <br />
            <strong>5段階</strong>で診断します
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-3">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">
            診断レベル
          </h2>
          <ul className="space-y-2">
            {LEVEL_ITEMS.map((item) => (
              <li key={item.label} className="flex items-center gap-3">
                <span className="text-xl w-8">{item.icon}</span>
                <span className="font-semibold text-gray-700 w-36">{item.label}</span>
                <span className="text-sm text-gray-400">{item.desc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-4 text-center">
          {[
            { icon: "📝", label: "20問" },
            { icon: "⏱️", label: "約10分" },
            { icon: "📄", label: "PDF出力可" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-3"
            >
              <div className="text-2xl">{item.icon}</div>
              <div className="text-sm font-semibold text-gray-600 mt-1">{item.label}</div>
            </div>
          ))}
        </div>

        <Link
          href="/quiz"
          className="block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg py-4 rounded-2xl shadow-md transition-colors"
        >
          診断を開始する →
        </Link>
      </div>
    </main>
  );
}
