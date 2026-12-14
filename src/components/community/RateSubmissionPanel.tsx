"use client";

import { useState } from "react";
import { BIG5_SLUGS, lenderName, termLabel, type RateType } from "@/lib/communityRates";

const PROVINCES = [
  "Ontario",
  "British Columbia",
  "Alberta",
  "Quebec",
  "Manitoba",
  "Saskatchewan",
  "Nova Scotia",
  "New Brunswick",
  "Newfoundland & Labrador",
  "PEI",
];

const EXTRA_LENDERS = [
  { slug: "nationalbank", label: "National Bank" },
  { slug: "desjardins", label: "Desjardins" },
  { slug: "meridian", label: "Meridian Credit Union" },
  { slug: "atb", label: "ATB Financial" },
  { slug: "vancity", label: "Vancity" },
  { slug: "coastcapital", label: "Coast Capital" },
  { slug: "firstnational", label: "First National" },
  { slug: "rfa", label: "RFA" },
  { slug: "nesto", label: "nesto" },
  { slug: "wealthsimple", label: "Wealthsimple" },
  { slug: "truenorth", label: "True North Mortgage" },
  { slug: "butlermortgage", label: "Butler Mortgage" },
  { slug: "tangerine", label: "Tangerine" },
  { slug: "simplii", label: "Simplii Financial" },
  { slug: "manulife", label: "Manulife Bank" },
  { slug: "other", label: "Other Canadian Lender" },
];

export default function RateSubmissionPanel() {
  const [lender, setLender] = useState("td");
  const [termMonths, setTermMonths] = useState(60);
  const [rateType, setRateType] = useState<RateType>("fixed");
  const [insured, setInsured] = useState<"insured" | "uninsured">("uninsured");
  const [purpose, setPurpose] = useState<"renewal" | "purchase" | "switch" | "refinance">("renewal");
  const [province, setProvince] = useState("Ontario");
  const [rateText, setRateText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const numericRate = Number(rateText);
  const valid = rateText.trim() !== "" && Number.isFinite(numericRate) && numericRate >= 1 && numericRate <= 15;

  const selectedLenderLabel =
    EXTRA_LENDERS.find((l) => l.slug === lender)?.label ?? lenderName(lender);

  const reportBody = valid
    ? [
        "Anonymous Canadian Mortgage Rate Report",
        `Lender: ${selectedLenderLabel}`,
        `Product: ${termLabel(termMonths)} ${rateType}`,
        `Rate: ${numericRate.toFixed(2)}%`,
        `Status: ${insured === "insured" ? "Insured (<20% down)" : "Uninsured (20%+ down)"}`,
        `Transaction: ${purpose}`,
        `Province: ${province}`,
        `Submitted: ${new Date().toISOString().slice(0, 10)}`,
      ].join("\n")
    : "";

  const mailtoHref = valid
    ? `mailto:contact@latestmortgagerates.ca?subject=${encodeURIComponent(
        `Anonymous Rate Report: ${selectedLenderLabel} ${numericRate.toFixed(2)}% (${termLabel(termMonths)} ${rateType})`
      )}&body=${encodeURIComponent(reportBody)}`
    : "#";

  const handleCopy = async () => {
    if (!valid) return;
    try {
      await navigator.clipboard.writeText(reportBody);
      setCopied(true);
      setSubmitted(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setSubmitted(true);
    }
  };

  return (
    <section className="card-default p-6 mt-8 border-teal-200 bg-gradient-to-br from-white to-teal-50/40">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-100 px-2.5 py-0.5 rounded-full mb-1.5">
            Help Canadian Borrowers
          </span>
          <h2 className="text-xl font-bold text-slate-900">
            Contribute Your Real Rate Anonymously (15 Seconds)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Just received a renewal letter or signed a mortgage commitment? Share your rate details anonymously to keep Canada&apos;s borrower-reported median accurate — no name, address, or account numbers required.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label htmlFor="sub-lender" className="block text-xs font-semibold text-slate-700 mb-1">
            Lender
          </label>
          <select
            id="sub-lender"
            value={lender}
            onChange={(e) => setLender(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <optgroup label="Big 5 Banks">
              {BIG5_SLUGS.map((slug) => (
                <option key={slug} value={slug}>
                  {lenderName(slug)}
                </option>
              ))}
            </optgroup>
            <optgroup label="Other Canadian Lenders">
              {EXTRA_LENDERS.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.label}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div>
          <label htmlFor="sub-rate" className="block text-xs font-semibold text-slate-700 mb-1">
            Rate Offered / Signed (%)
          </label>
          <input
            id="sub-rate"
            inputMode="decimal"
            placeholder="4.39"
            value={rateText}
            onChange={(e) => {
              setRateText(e.target.value);
              setSubmitted(false);
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="sub-term" className="block text-xs font-semibold text-slate-700 mb-1">
            Term &amp; Type
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <select
              id="sub-term"
              value={termMonths}
              onChange={(e) => setTermMonths(Number(e.target.value))}
              className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
            >
              {[12, 24, 36, 48, 60].map((m) => (
                <option key={m} value={m}>
                  {m / 12}-yr
                </option>
              ))}
            </select>
            <select
              aria-label="Rate type"
              value={rateType}
              onChange={(e) => setRateType(e.target.value as RateType)}
              className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
            >
              <option value="fixed">Fixed</option>
              <option value="variable">Variable</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="sub-province" className="block text-xs font-semibold text-slate-700 mb-1">
            Province
          </label>
          <select
            id="sub-province"
            value={province}
            onChange={(e) => setProvince(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            {PROVINCES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
        <div className="flex items-center gap-3 text-xs text-slate-700">
          <span className="font-semibold">Equity:</span>
          <label className="inline-flex items-center gap-1.5">
            <input
              type="radio"
              name="sub-insured"
              checked={insured === "uninsured"}
              onChange={() => setInsured("uninsured")}
            />
            Uninsured (20%+ down)
          </label>
          <label className="inline-flex items-center gap-1.5">
            <input
              type="radio"
              name="sub-insured"
              checked={insured === "insured"}
              onChange={() => setInsured("insured")}
            />
            Insured (&lt;20% down)
          </label>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-700">
          <span className="font-semibold">Purpose:</span>
          {(["renewal", "switch", "purchase", "refinance"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPurpose(p)}
              className={`px-2.5 py-1 rounded-md border capitalize transition ${
                purpose === p
                  ? "bg-teal-600 text-white border-teal-600 font-semibold"
                  : "bg-white text-slate-700 border-slate-300 hover:border-teal-400"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={mailtoHref}
          onClick={(e) => {
            if (!valid) {
              e.preventDefault();
              return;
            }
            setSubmitted(true);
          }}
          aria-disabled={!valid}
          className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold transition ${
            valid
              ? "bg-teal-700 text-white hover:bg-teal-800"
              : "bg-slate-200 text-slate-500 cursor-not-allowed"
          }`}
        >
          Send Anonymous Rate Report →
        </a>
        <button
          type="button"
          disabled={!valid}
          onClick={handleCopy}
          className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold border transition ${
            valid
              ? "border-slate-300 bg-white text-slate-800 hover:border-teal-600"
              : "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          {copied ? "✓ Report Copied" : "Copy Formatted Report"}
        </button>
        {submitted && (
          <span className="text-xs font-medium text-emerald-700">
            Thank you — verified submissions are folded into our weekly borrower-reported median.
          </span>
        )}
      </div>
    </section>
  );
}
