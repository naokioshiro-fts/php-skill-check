"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { questions } from "@/data/questions";
import { calcResult } from "@/lib/scoring";
import { SkillResult } from "@/types";
import LevelBadge from "@/components/LevelBadge";
import CategoryBar from "@/components/CategoryBar";

const LEVEL_COLORS: Record<number, string> = {
  1: "from-gray-400 to-gray-600",
  2: "from-blue-400 to-blue-600",
  3: "from-green-400 to-green-600",
  4: "from-orange-400 to-orange-600",
  5: "from-purple-400 to-purple-600",
};

const LEVEL_BG: Record<number, string> = {
  1: "bg-gray-50 border-gray-200",
  2: "bg-blue-50 border-blue-200",
  3: "bg-green-50 border-green-200",
  4: "bg-orange-50 border-orange-200",
  5: "bg-purple-50 border-purple-200",
};

export default function ResultPage() {
  const router = useRouter();
  const resultRef = useRef<HTMLDivElement>(null);
  const [result, setResult] = useState<SkillResult | null>(null);
  const [isPrinting, setIsPrinting] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem("quiz_answers");
    if (!raw) {
      router.push("/quiz");
      return;
    }
    const answers: number[] = JSON.parse(raw);
    setResult(calcResult(questions, answers));
  }, [router]);

  async function handleDownloadPDF() {
    if (!resultRef.current || isPrinting) return;
    setIsPrinting(true);

    try {
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).default;

      const canvas = await html2canvas(resultRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const imgW = pageW - 20;
      const imgH = (canvas.height * imgW) / canvas.width;

      let y = 10;
      if (imgH <= pageH - 20) {
        pdf.addImage(imgData, "PNG", 10, y, imgW, imgH);
      } else {
        let remaining = imgH;
        let srcY = 0;
        while (remaining > 0) {
          const sliceH = Math.min(remaining, pageH - 20);
          const sliceCanvas = document.createElement("canvas");
          sliceCanvas.width = canvas.width;
          sliceCanvas.height = (sliceH / imgW) * canvas.width;
          const ctx = sliceCanvas.getContext("2d")!;
          ctx.drawImage(canvas, 0, srcY * (canvas.width / imgW), canvas.width, sliceCanvas.height, 0, 0, canvas.width, sliceCanvas.height);
          pdf.addImage(sliceCanvas.toDataURL("image/png"), "PNG", 10, y, imgW, sliceH);
          remaining -= sliceH;
          srcY += sliceH;
          if (remaining > 0) {
            pdf.addPage();
            y = 10;
          }
        }
      }

      const date = new Date().toLocaleDateString("ja-JP").replace(/\//g, "-");
      pdf.save(`PHP診断結果_${date}.pdf`);
    } finally {
      setIsPrinting(false);
    }
  }

  function handlePrint() {
    window.print();
  }

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-400 animate-pulse">診断結果を計算中...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 print:bg-white print:p-0">
      <div className="max-w-xl mx-auto pt-6 space-y-5 print:pt-0 print:space-y-4">
        {/* Action buttons (hidden on print) */}
        <div className="flex gap-3 print:hidden">
          <button
            onClick={handleDownloadPDF}
            disabled={isPrinting}
            className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold py-3 rounded-xl transition-colors"
          >
            {isPrinting ? (
              <span className="animate-pulse">生成中...</span>
            ) : (
              <>📄 PDFダウンロード</>
            )}
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl transition-colors"
          >
            🖨️ 印刷
          </button>
        </div>

        {/* Result card (captured for PDF) */}
        <div ref={resultRef} className="bg-white rounded-2xl shadow-md overflow-hidden print:shadow-none print:rounded-none">
          {/* Header */}
          <div className={`bg-gradient-to-r ${LEVEL_COLORS[result.level]} p-6 text-white`}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">🐘</span>
              <span className="font-bold text-white/80 text-sm">PHP スキル診断 結果</span>
            </div>
            <div className="text-3xl font-extrabold mt-2">{result.title}</div>
            <div className="mt-3 flex items-center gap-3">
              <div className="text-white/80 text-sm">
                正解: {result.totalScore} / {result.maxScore} 問 ({result.percentage}%)
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Level badge */}
            <div className={`rounded-xl border p-4 ${LEVEL_BG[result.level]}`}>
              <div className="flex items-center gap-4">
                <LevelBadge level={result.level} />
                <p className="text-sm text-gray-600 leading-relaxed">{result.description}</p>
              </div>
            </div>

            {/* Score meter */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
                総合スコア
              </h3>
              <div className="relative h-8 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${LEVEL_COLORS[result.level]} rounded-full transition-all duration-1000 flex items-center justify-end pr-3`}
                  style={{ width: `${result.percentage}%` }}
                >
                  <span className="text-white font-bold text-sm">{result.percentage}%</span>
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>0%</span>
                <span>Lv.1</span>
                <span>Lv.2</span>
                <span>Lv.3</span>
                <span>Lv.4</span>
                <span>Lv.5 100%</span>
              </div>
            </div>

            {/* Category scores */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
                カテゴリー別スコア
              </h3>
              <CategoryBar scores={result.categoryScores} />
            </div>

            {/* Level guide */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
                スキルレベル基準
              </h3>
              <div className="space-y-1.5">
                {[
                  { lv: 1, range: "0〜29%", label: "入門レベル" },
                  { lv: 2, range: "30〜49%", label: "初級レベル" },
                  { lv: 3, range: "50〜69%", label: "中級レベル" },
                  { lv: 4, range: "70〜87%", label: "上級レベル" },
                  { lv: 5, range: "88〜100%", label: "エキスパートレベル" },
                ].map(({ lv, range, label }) => (
                  <div
                    key={lv}
                    className={`flex items-center gap-3 text-sm px-3 py-2 rounded-lg ${lv === result.level ? "bg-indigo-50 border border-indigo-200 font-bold" : "text-gray-500"}`}
                  >
                    <span className="w-5 text-center">{"★".repeat(lv)}</span>
                    <span className="w-20">{range}</span>
                    <span>{label}</span>
                    {lv === result.level && (
                      <span className="ml-auto text-indigo-600 text-xs">← あなた</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="text-center text-xs text-gray-400 pt-2 border-t">
              診断日: {new Date().toLocaleDateString("ja-JP")} | PHP スキル診断
            </div>
          </div>
        </div>

        {/* Retry button */}
        <Link
          href="/quiz"
          className="print:hidden block w-full text-center bg-white border-2 border-indigo-200 hover:border-indigo-400 text-indigo-600 font-bold py-3 rounded-xl transition-colors"
        >
          もう一度診断する
        </Link>
        <Link
          href="/"
          className="print:hidden block w-full text-center text-gray-400 hover:text-gray-600 font-medium py-2 transition-colors text-sm"
        >
          ← トップに戻る
        </Link>
      </div>
    </main>
  );
}
