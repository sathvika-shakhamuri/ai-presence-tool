"use client";

import { useRouter } from "next/navigation";
import { BarChart3, Clock, Search, Share2, Unlock, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusIndex, setStatusIndex] = useState(0);
  const [brandPreview, setBrandPreview] = useState("");
  const [brand, setBrand] = useState("");
  const [industry, setIndustry] = useState("");
  const [competitorOne, setCompetitorOne] = useState("");
  const [competitorTwo, setCompetitorTwo] = useState("");

  const statusMessages = useMemo(
    () => [
      "Querying ChatGPT...",
      "Querying Claude...",
      "Calculating score...",
    ],
    []
  );

  useEffect(() => {
    if (!isSubmitting) {
      setStatusIndex(0);
      return;
    }

    const interval = window.setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % statusMessages.length);
    }, 900);

    return () => window.clearInterval(interval);
  }, [isSubmitting, statusMessages.length]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError(null);

    const brandName = brand.trim();
    const industryName = industry.trim();
    const competitors = [competitorOne, competitorTwo]
      .map((value) => value.trim())
      .filter(Boolean);

    if (!brandName || !industryName) {
      setError("Please enter both brand name and industry.");
      setIsSubmitting(false);
      return;
    }

    setBrandPreview(brandName);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          brandName,
          industry: industryName,
          competitors,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Failed to analyze brand.");
      }

      window.sessionStorage.setItem(
        "ai-presence-report",
        JSON.stringify(data)
      );
      const params = new URLSearchParams({
        brand: brandName,
        industry: industryName,
      });
      router.push(`/results?${params.toString()}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-[#0A0A0A]">
      <main className="relative mx-auto flex max-w-[1200px] flex-col gap-20 px-6 pb-24 pt-20">
        <header className="flex flex-col items-center gap-6 text-center">
          <div className="flex flex-col items-center">
            <span className="rounded-full bg-[#0D4D3D] px-6 py-2.5 text-base font-bold uppercase tracking-wider text-white shadow-sm">
              AI Presence Report
            </span>
            <p className="mt-2 flex items-center gap-1.5 text-center text-sm text-[#6B7280]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0D4D3D] text-[10px] font-bold text-white">
                A
              </span>
              Powered by{" "}
              <a
                href="https://www.airops.com"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#0D4D3D] underline-offset-2 hover:underline"
              >
                AirOps
              </a>
            </p>
          </div>
          <div className="flex flex-col items-center gap-6">
            <h1 className="text-center text-6xl font-bold leading-tight text-[#111827]">
              Are You Visible to AI?
            </h1>
            <p className="mt-4 max-w-[700px] text-center text-xl text-[#6B7280]">
              Find out in 30 seconds. Compare how ChatGPT, Claude & Perplexity describe you vs. competitors.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-base font-medium text-[#4A5568]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F5F5F5] px-3 py-1">
                <Zap className="h-4 w-4 text-[#0D4D3D]" />
                Free
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F5F5F5] px-3 py-1">
                <Unlock className="h-4 w-4 text-[#0D4D3D]" />
                No signup
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F5F5F5] px-3 py-1">
                <Clock className="h-4 w-4 text-[#0D4D3D]" />
                30 seconds
              </span>
            </div>
          </div>
        </header>

        <section className="-mt-4 flex flex-col items-center gap-6">
          <div className="w-full max-w-[600px] rounded-2xl border border-[#E2E8F0] bg-white p-12 shadow-xl">
            <form className="grid gap-6 sm:grid-cols-2" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium uppercase tracking-wide text-[#4A5568]">
                  Brand name
                </label>
                <input
                  name="brand"
                  required
                  value={brand}
                  onChange={(event) => setBrand(event.target.value)}
                  placeholder="e.g. Nimbus AI"
                  className="h-12 rounded-lg border border-[#E2E8F0] bg-[#F5F5F5] px-3 text-base text-[#0A0A0A] placeholder:text-[#718096] focus:border-[#0D4D3D] focus:outline-none focus:ring-2 focus:ring-[rgba(13,77,61,0.2)]"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium uppercase tracking-wide text-[#4A5568]">
                  Industry
                </label>
                <input
                  name="industry"
                  required
                  value={industry}
                  onChange={(event) => setIndustry(event.target.value)}
                  placeholder="e.g. Marketing analytics"
                  className="h-12 rounded-lg border border-[#E2E8F0] bg-[#F5F5F5] px-3 text-base text-[#0A0A0A] placeholder:text-[#718096] focus:border-[#0D4D3D] focus:outline-none focus:ring-2 focus:ring-[rgba(13,77,61,0.2)]"
                />
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs font-medium uppercase tracking-wide text-[#4A5568]">
                  Competitors (optional - we'll suggest some)
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <input
                    name="competitors"
                    value={competitorOne}
                    onChange={(event) => setCompetitorOne(event.target.value)}
                    placeholder="Competitor 1"
                    className="h-11 rounded-lg border border-[#E2E8F0] bg-[#F5F5F5] px-3 text-base text-[#0A0A0A] placeholder:text-[#718096] focus:border-[#0D4D3D] focus:outline-none focus:ring-2 focus:ring-[rgba(13,77,61,0.2)]"
                  />
                  <input
                    name="competitors"
                    value={competitorTwo}
                    onChange={(event) => setCompetitorTwo(event.target.value)}
                    placeholder="Competitor 2"
                    className="h-11 rounded-lg border border-[#E2E8F0] bg-[#F5F5F5] px-3 text-base text-[#0A0A0A] placeholder:text-[#718096] focus:border-[#0D4D3D] focus:outline-none focus:ring-2 focus:ring-[rgba(13,77,61,0.2)]"
                  />
                </div>
                <p className="mt-2 text-sm text-[#4A5568]">
                  Leave blank and we'll auto-suggest based on your industry
                </p>
              </div>
              <div className="sm:col-span-2">
                <button
                  className="w-full rounded-lg bg-[#00FF7F] py-4 text-lg font-semibold text-black shadow-md transition-all duration-200 hover:bg-[#00E070] hover:scale-[1.02] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Launching analysis..." : "Analyze My Brand"}
                </button>
                {error ? (
                  <p className="mt-3 text-sm text-rose-400">{error}</p>
                ) : null}
              </div>
            </form>
          </div>
        </section>

        <section className="-mt-4 grid gap-6 text-sm text-[#4A5568] sm:grid-cols-3">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(13,77,61,0.2)] bg-[rgba(13,77,61,0.08)]">
              <BarChart3 className="h-5 w-5 shrink-0 text-[#0D4D3D]" />
            </div>
            <p className="mt-4 text-base font-bold text-[#1A1A1A]">
              Competitive Benchmarking
            </p>
            <p className="mt-2">
              See how you rank vs competitors across key AI prompts and
              categories.
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(13,77,61,0.2)] bg-[rgba(13,77,61,0.08)]">
              <Search className="h-5 w-5 shrink-0 text-[#0D4D3D]" />
            </div>
            <p className="mt-4 text-base font-bold text-[#1A1A1A]">
              AI Coverage Analysis
            </p>
            <p className="mt-2">
              Discover where you're mentioned (and where you're not) across
              agents.
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(13,77,61,0.2)] bg-[rgba(13,77,61,0.08)]">
              <Share2 className="h-5 w-5 shrink-0 text-[#0D4D3D]" />
            </div>
            <p className="mt-4 text-base font-bold text-[#1A1A1A]">
              Shareable Insights
            </p>
            <p className="mt-2">
              Get a data-driven report you can share with your team and stakeholders.
            </p>
          </div>
        </section>
      </main>

      {isSubmitting ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A5568]">
              Analyzing {brandPreview ? `for ${brandPreview}` : ""}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-[#1A1A1A]">
              {statusMessages[statusIndex]}
            </h2>
            <p className="mt-2 text-sm text-[#4A5568]">
              Please wait while we gather AI responses for your report.
            </p>
            <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
              <div className="h-full w-2/3 rounded-full bg-[#00FF7F] transition-all duration-700" />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
