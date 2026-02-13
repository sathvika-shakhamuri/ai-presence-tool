"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ShareableCard } from "../components/ShareableCard";

type Ranking = {
  name: string;
  score: number;
};

type AgentResponse = {
  mentioned: boolean;
  response: string;
};

type BrandData = {
  brandName: string;
  score: number;
  industry: string;
  rankings: Ranking[];
  aiResponses: {
    chatgpt: AgentResponse;
    claude: AgentResponse;
    perplexity: AgentResponse;
  };
  categories: { name: string; score: number }[];
  insights: string[];
  whatsWorking?: { icon: string; text: string; metric: string }[];
  whatCanBeImproved?: { icon: string; text: string; opportunity: string }[];
  topSearches?: {
    query: string;
    volume: number;
    visibility: number;
    opportunity: "high" | "medium" | "low";
  }[];
  contentOpportunities?: {
    title: string;
    impact: string;
    priority?: "high" | "medium" | "low" | "HIGH" | "MEDIUM" | "LOW";
    reason?: string;
    why?: string;
    keywords?: string[];
    searchVolume?: number | string;
    currentRanking?: string;
    competitorsCovering?: string[];
  }[];
  competitorStrategies?: Record<string, string[]>;
  improvementPath?: {
    currentScore: number;
    potentialScore: number;
    timeframe: string;
    benefits: string[];
  };
};

const STORAGE_KEY = "ai-presence-report";

/**
 * Opportunity Score color only. Used for the AI Presence Score number/circle.
 * >= 75: Green | >= 40 and < 75: Amber | < 40: Red
 */
function getOpportunityScoreColor(score: number | null | undefined): string {
  if (score == null || Number.isNaN(score)) return "#9CA3AF";
  const s = Number(score);
  if (s >= 75) return "#10B981";
  if (s >= 40) return "#F59E0B";
  return "#EF4444";
}

/** Ranking comparison: green >= 80, amber 40–79, red < 40 */
function getRankingScoreColor(score: number | null | undefined): string {
  if (score == null || Number.isNaN(score)) return "#9CA3AF";
  const s = Number(score);
  if (s >= 80) return "#10B981";
  if (s >= 40) return "#F59E0B";
  return "#EF4444";
}

function ResultsContent() {
  const searchParams = useSearchParams();
  const fallbackBrand = searchParams.get("brand") || "Your Brand";
  const fallbackIndustry = searchParams.get("industry") || "your industry";

  const [brandData, setBrandData] = useState<BrandData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [displayScore, setDisplayScore] = useState(0);
  const [shareLink, setShareLink] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const shareCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setError("No report data found. Please run a new analysis.");
      return;
    }

    try {
      const parsed = JSON.parse(stored) as BrandData;
      setBrandData(parsed);
      setError(null);
    } catch (err) {
      setError("Failed to load report data. Please run a new analysis.");
    }
  }, []);

  useEffect(() => {
    if (!brandData) return;
    const target = Math.max(0, Math.min(100, brandData.score));
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setDisplayScore(Math.round(target * progress));
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [brandData]);

  useEffect(() => {
    setShareLink(window.location.origin);
  }, []);

  const brandName = brandData?.brandName || fallbackBrand;
  const industry = brandData?.industry || fallbackIndustry;

  const rankings = useMemo<Ranking[]>(
    () =>
      brandData?.rankings || [
        { name: brandName, score: 42 },
        { name: "Competitor A", score: 58 },
        { name: "Competitor B", score: 36 },
      ],
    [brandData, brandName]
  );

  const shareText = `Just checked how AI agents talk about ${brandName}. Score: ${
    brandData?.score ?? 42
  }/100. Check yours:`;

  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    shareLink || "https://example.com"
  )}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareText
  )}&url=${encodeURIComponent(shareLink || "https://example.com")}`;

  const topCategories = useMemo(() => {
    const cats = brandData?.categories ?? [];
    return [...cats].sort((a, b) => b.score - a.score).map((c) => c.name);
  }, [brandData?.categories]);

  const topCategoriesWithScores = useMemo(() => {
    const cats = brandData?.categories ?? [];
    return [...cats]
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((c) => ({ name: c.name, score: c.score }));
  }, [brandData?.categories]);

  const mentionedBy = useMemo(
    () => [
      { name: "ChatGPT", mentioned: brandData?.aiResponses?.chatgpt?.mentioned ?? false },
      { name: "Claude", mentioned: brandData?.aiResponses?.claude?.mentioned ?? false },
      { name: "Perplexity", mentioned: brandData?.aiResponses?.perplexity?.mentioned ?? false },
    ],
    [brandData?.aiResponses]
  );

  const TOTAL_BRANDS_GLOBAL = 2847;

  const rankLabel = useMemo(() => {
    const score = brandData?.score ?? 0;
    const normalized = Math.max(0, Math.min(100, score));
    const rank = Math.max(
      1,
      Math.round(Math.pow((100 - normalized) / 100, 1.35) * (TOTAL_BRANDS_GLOBAL - 1)) + 1
    );
    return `You rank #${rank.toLocaleString()} out of ${TOTAL_BRANDS_GLOBAL.toLocaleString()} brands`;
  }, [brandData?.score]);

  const viralShareInsight = useMemo(() => {
    const mentioned = mentionedBy.filter((m) => m.mentioned);
    if (mentioned.length >= 2) {
      return `${mentioned.map((m) => m.name).join(" & ")} mention us in AI searches`;
    }
    if (mentioned.length === 1) {
      return `${mentioned[0].name} mentions us in AI searches`;
    }
    return "we're building our AI visibility";
  }, [mentionedBy]);

  const viralShareText = `Just checked my AI visibility score: ${brandData?.score ?? displayScore}/100! 🚀\n\nTurns out ${viralShareInsight}.\n\nCheck your brand's AI presence: ${shareLink}\n\n#AIVisibility #GrowthMarketing`;

  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareLink)}`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(viralShareText)}`;

  const handleCopyLink = () => {
    window.navigator.clipboard.writeText(shareLink);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const contentOpportunities = brandData?.contentOpportunities ?? [];
  const competitorStrategies = brandData?.competitorStrategies ?? {};
  const improvementPath = brandData?.improvementPath;
  const whatsWorking = brandData?.whatsWorking ?? [];
  const whatCanBeImproved = brandData?.whatCanBeImproved ?? [];
  const improvementTotal = whatCanBeImproved.reduce((total, item) => {
    const match = item.opportunity.match(/-?\d+/);
    return total + (match ? Number(match[0]) : 0);
  }, 0);
  const currentWeaknesses =
    whatCanBeImproved.length > 0
      ? whatCanBeImproved.map((item) => item.text)
      : [
          "Not consistently mentioned across AI agents.",
          "Competitors dominate comparison prompts.",
          "Low visibility in discovery searches.",
        ];

  const currentScore = improvementPath?.currentScore ?? brandData?.score ?? 0;
  const potentialScore = improvementPath?.potentialScore ?? currentScore;

  type RawOpportunity = NonNullable<BrandData["contentOpportunities"]>[number];
  const fallbackOpportunities: RawOpportunity[] = [
    {
      title: "Ultimate Guide to Sustainable Footwear",
      impact: "+10 points",
      priority: "HIGH",
      why: "High-intent searches where you are rarely cited.",
      keywords: ["sustainable running shoes", "eco athletic footwear"],
      searchVolume: "5,400/month",
      currentRanking: "Not mentioned",
      competitorsCovering: ["Allbirds", "Veja"],
    },
  ];
  const opportunitySource: RawOpportunity[] =
    contentOpportunities.length > 0 ? contentOpportunities : fallbackOpportunities;
  const normalizedOpportunities = opportunitySource.map((item) => {
    const priority = (item.priority ?? "MEDIUM").toString().toUpperCase() as
      | "HIGH"
      | "MEDIUM"
      | "LOW";
    const searchVolume =
      typeof item.searchVolume === "number"
        ? `${item.searchVolume.toLocaleString()}/month`
        : item.searchVolume || "—";
    return {
      title: item.title,
      impact: item.impact,
      priority,
      why: item.why ?? item.reason ?? "High intent query opportunity.",
      keywords: item.keywords ?? [],
      searchVolume,
      currentRanking: item.currentRanking ?? "Not mentioned",
      competitorsCovering: item.competitorsCovering ?? [],
    };
  });

  const competitorEntries: Array<[string, string[]]> =
    Object.keys(competitorStrategies).length > 0
      ? Object.entries(competitorStrategies).map(([name, strategies]) => [
          name,
          Array.isArray(strategies) ? strategies : [],
        ])
      : [["Competitor", ["Owns top comparison content."]]];

  return (
    <div className="relative min-h-screen overflow-hidden text-[#0A0A0A]">
      <main className="relative mx-auto flex max-w-5xl flex-col gap-4 px-6 pb-10 pt-8 sm:px-10">
        <header className="flex flex-col items-center">
          <div className="flex flex-col items-center">
            <span className="rounded-full bg-[#0D4D3D] px-6 py-2.5 text-base font-bold uppercase tracking-wider text-white shadow-sm">
              AI Presence Report
            </span>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-[#6B7280]">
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
          <div
            className="mt-5 w-full max-w-2xl rounded-xl border border-[#E5E7EB] bg-[#F0FDF4] px-5 py-3 text-center"
          >
            <h1 className="text-4xl font-bold text-[#0D4D3D]">
              {brandName} in {industry}
            </h1>
          </div>
          <p className="mb-1 mt-2 max-w-2xl text-center text-lg font-medium text-[#111827]">
            Here is a quick snapshot of how today&apos;s leading AI agents describe
            your brand.
          </p>
          {error ? <p className="text-sm text-rose-500">{error}</p> : null}
        </header>

        <section
          className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm"
          style={{ marginBottom: 24 }}
        >
          <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr] lg:gap-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#4A5568]">
                AI Presence Score
              </p>
              <div
                className="mt-2 text-6xl font-extrabold leading-none transition-colors duration-500"
                style={{ color: getOpportunityScoreColor(displayScore) }}
              >
                {displayScore}/100
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#4A5568]">
                Ranking Comparison
              </p>
              <div className="mt-2 space-y-2">
                {rankings.map((ranking, index) => {
                  const width = `${Math.min(100, Math.max(0, ranking.score))}%`;
                  const barColor = getRankingScoreColor(ranking.score);
                  return (
                    <div key={`${ranking.name}-${index}`}>
                      <div className="flex items-center justify-between text-[#111827]">
                        <span className="font-medium">{ranking.name}</span>
                        <span
                          className="font-bold transition-colors duration-300"
                          style={{ color: barColor }}
                        >
                          {ranking.score}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 rounded-full bg-[#E2E8F0]">
                        <div
                          className="h-2 rounded-full transition-all duration-700"
                          style={{ width, backgroundColor: barColor }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm"
          style={{ marginBottom: 24 }}
        >
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-[#111827]">
              What AI Agents Say
            </h2>
            <p className="text-sm text-[#4A5568]">
              One full response, with two more locked until you unlock the
              report.
            </p>
          </div>
          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F5F5F5] p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A5568]">
                  ChatGPT
                </p>
                <span
                  className={`rounded-full border px-3 py-1 text-xs ${
                    brandData?.aiResponses?.chatgpt?.mentioned
                      ? "border-[rgba(13,77,61,0.3)] bg-[rgba(13,77,61,0.08)] text-[#0D4D3D]"
                      : "border-[#E2E8F0] bg-[#F5F5F5] text-[#4A5568]"
                  }`}
                >
                  {brandData?.aiResponses?.chatgpt?.mentioned
                    ? "✓ Mentioned"
                    : "❌ Not mentioned"}
                </span>
              </div>
              <p className="mt-4 text-sm text-[#4A5568]">
                {brandData?.aiResponses?.chatgpt?.response ||
                  `“${brandName} positions itself as an innovative ${industry} brand delivering measurable outcomes through AI-driven insights.”`}
              </p>
            </div>
            {[
              {
                label: "Claude",
                text:
                  brandData?.aiResponses?.claude?.response ||
                  `“${brandName} is a modern, AI-first leader in ${industry}, known for intelligent automation and a confident product vision.”`,
              },
              {
                label: "Perplexity",
                text:
                  brandData?.aiResponses?.perplexity?.response ||
                  `“Top ${industry} brands include the most visible market leaders, with room for ${brandName} to increase AI visibility.”`,
              },
            ].map((item) => {
              const teaserLength = 120;
              const teaser = item.text.slice(0, teaserLength);
              const rest = item.text.slice(teaserLength);
              const hasRest = rest.length > 0;
              return (
                <div
                  key={item.label}
                  className="relative flex min-h-[160px] flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F5F5F5] p-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A5568]">
                      🔒 {item.label}
                    </p>
                    <span className="rounded-full border border-[rgba(13,77,61,0.3)] bg-[rgba(13,77,61,0.08)] px-3 py-1 text-xs text-[#0D4D3D]">
                      ✓ Mentioned 🔒
                    </span>
                  </div>
                  <div className="relative mt-4 flex-1">
                    <p className="text-sm text-[#4A5568]">
                      {teaser}
                      {hasRest ? (
                        <span
                          className="inline"
                          style={{
                            filter: "blur(6px)",
                            opacity: 0.3,
                          }}
                        >
                          {rest}
                        </span>
                      ) : null}
                    </p>
                    {hasRest ? (
                      <>
                        <div
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent"
                          aria-hidden
                        />
                        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end pt-8 pb-2">
                          <a
                            href="https://www.airops.com/signup"
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-lg bg-[#0D4D3D] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0a3d30]"
                            style={{
                              boxShadow: "0 4px 12px rgba(13, 77, 61, 0.3)",
                            }}
                          >
                            Unlock to see full response
                          </a>
                        </div>
                      </>
                    ) : (
                      <div className="mt-4 flex justify-center">
                        <a
                          href="https://www.airops.com/signup"
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg bg-[#0D4D3D] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0a3d30]"
                          style={{
                            boxShadow: "0 4px 12px rgba(13, 77, 61, 0.3)",
                          }}
                        >
                          Unlock to see full response
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section
          className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm"
          style={{ marginBottom: 24 }}
        >
          <h2 className="text-xl font-bold text-[#111827]">
            Category Coverage
          </h2>
          <p className="mt-0.5 text-sm text-[#4A5568]">
            Where AI agents mention your brand
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {(brandData?.categories || []).slice(0, 6).map((category, index) => {
              const isLocked = index > 2;
              return (
                <div
                  key={`${category.name}-${index}`}
                  className={`group relative rounded-xl border border-[#E5E7EB] px-4 py-3 text-sm transition-shadow ${
                    isLocked
                      ? "cursor-pointer bg-[#F5F5F5] text-[#6B7280] hover:shadow-md"
                      : "bg-white text-[#111827]"
                  }`}
                >
                  <div className={`flex items-center justify-between ${isLocked ? "transition-[filter] duration-200 group-hover:blur-[6px] group-hover:opacity-60" : ""}`}>
                    <span>{category.name}</span>
                    <span>{isLocked ? "🔒" : `${category.score}/100`}</span>
                  </div>
                  {isLocked ? (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-white/50 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
                      <a
                        href="https://www.airops.com/signup"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg bg-[#0D4D3D] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0a3d30]"
                        style={{
                          boxShadow: "0 4px 12px rgba(13, 77, 61, 0.3)",
                        }}
                      >
                        Request a free trial
                      </a>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
          <div className="mt-4">
            <a
              href="https://www.airops.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#00FF7F] px-4 py-2 text-sm font-semibold text-black shadow-md transition hover:bg-[#00E070]"
            >
              Track all categories with AirOps →
            </a>
          </div>
        </section>

        <section
          className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm"
          style={{ marginBottom: 24 }}
        >
          <h2 className="text-xl font-bold text-[#111827]">
            💡 Your Action Plan
          </h2>

          <div className="mt-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#4A5568]">
              Create this content
            </p>
          </div>
          <div className="mt-3 flex flex-col gap-3">
            {normalizedOpportunities.slice(0, 1).map((item) => {
              const isHigh = item.priority === "HIGH";
              const isMedium = item.priority === "MEDIUM";
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[rgba(13,77,61,0.2)] bg-[rgba(13,77,61,0.04)] p-[1px] shadow-sm"
                >
                  <div className="rounded-2xl bg-white p-5 text-[#1A1A1A]">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-lg font-semibold text-[#1A1A1A]">
                        {item.title}
                      </p>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                          isHigh
                            ? "bg-[#0D4D3D] text-white"
                            : isMedium
                            ? "bg-[#FEF3C7] text-[#D97706]"
                            : "bg-[#E2E8F0] text-[#4A5568]"
                        }`}
                      >
                        {item.priority} PRIORITY
                      </span>
                    </div>
                    <p className="mt-3 text-2xl font-semibold">
                      <span className="text-[#0D4D3D]">
                        {item.impact}
                      </span>{" "}
                      to your score
                    </p>
                    <p className="mt-2 text-sm text-[#4A5568]">{item.why}</p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#0D4D3D]">
                      {item.keywords.slice(0, 5).map((keyword) => (
                        <span
                          key={keyword}
                          className="rounded-full border border-[rgba(13,77,61,0.25)] bg-[rgba(13,77,61,0.08)] px-3 py-1"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#4A5568]">
                      <span className="rounded-full border border-[#E2E8F0] bg-[#F5F5F5] px-3 py-1">
                        {item.searchVolume} searches/mo
                      </span>
                      <span className="rounded-full border border-[#E2E8F0] bg-[#F5F5F5] px-3 py-1">
                        Status: {item.currentRanking}
                      </span>
                      {item.competitorsCovering.length ? (
                        <span className="rounded-full border border-[#E2E8F0] bg-[#F5F5F5] px-3 py-1">
                          Covered by {item.competitorsCovering.join(", ")}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}

            {normalizedOpportunities.slice(1, 3).map((item) => (
              <div
                key={item.title}
                className="relative rounded-2xl border border-[#E2E8F0] bg-white p-5 text-[#4A5568]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-base font-semibold text-[#1A1A1A]">
                    {item.title}
                  </p>
                  <span className="rounded-full border border-[#E2E8F0] bg-[#F5F5F5] px-3 py-1 text-xs font-semibold text-[#718096]">
                    🔒 Locked
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#4A5568] blur-sm">
                  {item.why}
                </p>
                <div className="pointer-events-none absolute inset-0 bg-white/40" />
              </div>
            ))}
            <p className="text-sm font-semibold text-[#4A5568]">
              🔒 Unlock 7 more opportunities
            </p>
          </div>

          <div className="mt-6 rounded-lg bg-[#F0FDF4] border border-[#0D4D3D]/20 p-4">
            <p className="text-base font-semibold text-[#111827]">
              📈 Expected impact · See results in 6-8 weeks with AirOps
            </p>
            <p className="mt-1.5 text-sm text-[#4A5568]">
              Score: {currentScore} → {potentialScore}  ·  Visibility: +28%
            </p>
            <div className="mt-4">
              <a
                href="https://www.airops.com/signup"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#00FF7F] px-4 py-2.5 text-sm font-semibold text-black shadow-md transition hover:bg-[#00E070]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/10 text-[10px] font-bold">
                  A
                </span>
                Start Free Trial →
              </a>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#111827]">
                Unlock the full AI Presence Report
              </h2>
              <p className="mt-1 text-sm text-[#4A5568]">
                See the full competitive analysis, content roadmap, and shareable insights for your team.
              </p>
              <p className="mt-2 text-xs text-[#4A5568]">
                Trusted by 2,847 brands improving AI visibility
              </p>
            </div>
            <form
              className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                setEmailSubmitted(true);
              }}
            >
              <input
                type="email"
                placeholder="you@company.com"
                className="h-11 flex-1 rounded-full border border-[#E2E8F0] bg-white px-4 text-sm text-[#1A1A1A] placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[rgba(13,77,61,0.2)]"
              />
              <button
                type="submit"
                className="h-11 rounded-full bg-[#00FF7F] px-5 text-sm font-semibold text-black shadow-md transition hover:bg-[#00E070]"
              >
                <span className="mr-2 inline-flex h-4 w-4 items-center justify-center rounded-full bg-black/10 text-[9px] font-bold">
                  A
                </span>
                Send My Report
              </button>
            </form>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[rgba(13,77,61,0.3)] bg-[rgba(13,77,61,0.06)] px-4 py-2 text-sm font-semibold text-[#0D4D3D] transition hover:bg-[rgba(13,77,61,0.12)]"
            >
              Share on LinkedIn
            </a>
            <a
              href={twitterUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[rgba(13,77,61,0.3)] bg-[rgba(13,77,61,0.06)] px-4 py-2 text-sm font-semibold text-[#0D4D3D] transition hover:bg-[rgba(13,77,61,0.12)]"
            >
              Share on Twitter
            </a>
          </div>

          {emailSubmitted ? (
            <div className="mt-8 flex flex-col items-center gap-5">
              <h2 className="text-2xl font-bold text-[#1A1A1A]">
                Your shareable card
              </h2>
              <p className="text-center text-[#4A5568]">
                Download or share your AI Presence Report card
              </p>
              <div className="flex justify-center overflow-hidden rounded-2xl p-4">
                <div
                  className="origin-top"
                  style={{ transform: "scale(0.85)" }}
                >
                  <ShareableCard
                    ref={shareCardRef}
                    brandName={brandName}
                    brandInitial={(brandName.charAt(0) || "B").toUpperCase()}
                    score={brandData?.score ?? displayScore}
                    topCategories={topCategories.length ? topCategories : [industry, "Brand visibility", "AI mentions"]}
                    topCategoriesWithScores={
                      topCategoriesWithScores.length
                        ? topCategoriesWithScores
                        : undefined
                    }
                    mentionedBy={mentionedBy}
                    rankLabel={rankLabel}
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={linkedInShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[rgba(13,77,61,0.3)] bg-white px-5 py-2.5 text-sm font-semibold text-[#0D4D3D] transition hover:bg-[rgba(13,77,61,0.06)]"
                >
                  Share on LinkedIn
                </a>
                <a
                  href={twitterShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[rgba(13,77,61,0.3)] bg-white px-5 py-2.5 text-sm font-semibold text-[#0D4D3D] transition hover:bg-[rgba(13,77,61,0.06)]"
                >
                  Share on Twitter
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="rounded-full border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1A1A1A] transition hover:bg-[#F5F5F5]"
                >
                  {copySuccess ? "Copied!" : "Copy Link"}
                </button>
              </div>
            </div>
          ) : null}
        </section>
      </main>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-[#4A5568]">
          Loading report...
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
