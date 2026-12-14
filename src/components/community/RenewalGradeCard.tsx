"use client";

import { useState } from "react";
import {
  formatAsOf,
  formatRate,
  formatSpread,
  lenderName,
  termLabel,
  type RateType,
  type ScoreResult,
} from "@/lib/communityRates";

interface RenewalGradeCardProps {
  score: ScoreResult;
  offerRate: number;
  lenderSlug: string | null;
  termMonths: number;
  rateType: RateType;
}

const VERDICT_CARD_META: Record<
  ScoreResult["verdict"],
  { grade: string; accent: string; pillBg: string; pillText: string }
> = {
  great: {
    grade: "A · Great Offer",
    accent: "#10b981",
    pillBg: "bg-emerald-500/20 text-emerald-200 border-emerald-400/30",
    pillText: "GREAT OFFER",
  },
  fair: {
    grade: "B · Fair Offer",
    accent: "#14b8a6",
    pillBg: "bg-teal-500/20 text-teal-200 border-teal-400/30",
    pillText: "FAIR OFFER",
  },
  negotiate: {
    grade: "C · Negotiate",
    accent: "#f59e0b",
    pillBg: "bg-amber-500/20 text-amber-200 border-amber-400/30",
    pillText: "NEGOTIATE HIGHER SAVINGS",
  },
  insufficient: {
    grade: "Rate Check",
    accent: "#94a3b8",
    pillBg: "bg-slate-500/20 text-slate-200 border-slate-400/30",
    pillText: "RATE BENCHMARK",
  },
};

export function buildShareText(props: RenewalGradeCardProps): string {
  const bankLabel = props.lenderSlug ? lenderName(props.lenderSlug) : "Canadian lender";
  const product = `${termLabel(props.termMonths)} ${props.rateType}`;
  const headline = props.score.comparisonHeadline
    ? `${props.score.comparisonHeadline}.`
    : `Checked against recent Canadian borrower reports.`;
  const medianBit =
    props.score.median != null
      ? ` Reported median: ${formatRate(props.score.median)} (N=${props.score.n}).`
      : "";
  return `My ${bankLabel} ${product} offer of ${formatRate(props.offerRate)}: ${headline}${medianBit} Checked free at https://latestmortgagerates.ca/tools/renewal-offer-checker/`;
}

export default function RenewalGradeCard(props: RenewalGradeCardProps) {
  const { score, offerRate, lenderSlug, termMonths, rateType } = props;
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const meta = VERDICT_CARD_META[score.verdict];
  const bankLabel = lenderSlug ? lenderName(lenderSlug) : "Canadian Lender";
  const product = `${termLabel(termMonths)} ${rateType === "fixed" ? "Fixed" : "Variable"}`;
  const shareText = buildShareText(props);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleDownloadPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 1200, 630);
    grad.addColorStop(0, "#0f172a");
    grad.addColorStop(0.6, "#111827");
    grad.addColorStop(1, "#134e4a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 630);

    // Subtle border card
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, 1104, 534);

    // Top eyebrow
    ctx.fillStyle = "#5eead4";
    ctx.font = "bold 24px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
    ctx.fillText("LATESTMORTGAGERATES.CA · RENEWAL GRADE CARD", 92, 114);

    // Verdict pill
    ctx.fillStyle = meta.accent;
    ctx.fillRect(92, 144, 340, 48);
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 22px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
    ctx.fillText(meta.pillText, 112, 176);

    // Offer rate + lender
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 84px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
    ctx.fillText(formatRate(offerRate), 92, 290);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 32px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
    ctx.fillText(`${bankLabel} · ${product}`, 92, 342);

    // Headline
    const headline =
      score.comparisonHeadline || `Benchmarked against Canadian borrower-reported rates`;
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 30px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
    ctx.fillText(headline.slice(0, 68), 92, 412);

    // 3 metrics strip
    const metrics = [
      {
        label: "BORROWER MEDIAN",
        val: score.median != null ? `${formatRate(score.median)} (N=${score.n})` : "—",
      },
      {
        label: "BIG-5 POSTED MEDIAN",
        val: score.big5PostedMedian != null ? formatRate(score.big5PostedMedian) : "—",
      },
      {
        label: "VS. MEDIAN",
        val: score.vsMedianPts != null ? formatSpread(-score.vsMedianPts) : "—",
      },
    ];
    metrics.forEach((m, idx) => {
      const x = 92 + idx * 345;
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(x, 450, 320, 86);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 16px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
      ctx.fillText(m.label, x + 20, 482);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 26px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
      ctx.fillText(m.val, x + 20, 518);
    });

    // Footer
    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 18px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
    ctx.fillText(
      `As of ${formatAsOf()} · Grade your renewal offer free at latestmortgagerates.ca/tools/renewal-offer-checker/`,
      92,
      566
    );

    const link = document.createElement("a");
    link.download = `renewal-grade-${(lenderSlug || "canada").toLowerCase()}-${offerRate.toFixed(2)}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="mt-6 rounded-xl bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 p-5 text-white border border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
          Shareable Renewal Grade Card
        </p>
        <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${meta.pillBg}`}>
          {meta.grade}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="text-3xl font-bold tracking-tight">{formatRate(offerRate)}</p>
          <p className="text-xs text-slate-300">
            {bankLabel} · {product}
          </p>
        </div>
        {score.median != null && (
          <div className="text-right">
            <p className="text-xs text-slate-400">Reported Median (N={score.n})</p>
            <p className="text-lg font-bold text-teal-300">{formatRate(score.median)}</p>
          </div>
        )}
      </div>

      {score.comparisonHeadline && (
        <p className="mt-3 text-sm font-medium text-slate-100">{score.comparisonHeadline}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleDownloadPng}
          className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 px-3.5 py-2 text-xs font-semibold text-white transition"
        >
          {downloaded ? "✓ PNG Downloaded" : "Download Shareable PNG"}
        </button>
        <button
          type="button"
          onClick={handleCopyText}
          className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-white border border-white/15 transition"
        >
          {copied ? "✓ Copied to Clipboard" : "Copy Summary for Forums / Social"}
        </button>
      </div>
    </div>
  );
}
