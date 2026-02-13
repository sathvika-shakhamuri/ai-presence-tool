"use client";

import { forwardRef } from "react";

export type ShareableCardProps = {
  brandName: string;
  brandInitial: string;
  score: number;
  topCategories: string[];
  topCategoriesWithScores?: { name: string; score?: number }[];
  mentionedBy: { name: string; mentioned: boolean }[];
  rankLabel: string;
};

const CARD_WIDTH = 400;
const CARD_HEIGHT = 580;

const ShareableCard = forwardRef<HTMLDivElement, ShareableCardProps>(
  (
    {
      brandName,
      brandInitial,
      score,
      topCategories,
      topCategoriesWithScores,
      mentionedBy,
      rankLabel,
    },
    ref
  ) => {
    const categoriesToShow = topCategoriesWithScores?.length
      ? topCategoriesWithScores.slice(0, 3)
      : topCategories.slice(0, 3).map((name) => ({ name }));

    return (
      <div
        ref={ref}
        className="relative flex flex-col overflow-hidden rounded-2xl font-sans"
        style={{
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          background: "linear-gradient(145deg, #F0FDF4 0%, #DCFCE7 25%, #BBF7D0 50%, #DCFCE7 75%, #F0FDF4 100%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "2px solid rgba(13, 77, 61, 0.35)",
          boxShadow: "0 0 0 1px rgba(13, 77, 61, 0.12), 0 8px 24px rgba(13, 77, 61, 0.1)",
        }}
      >
        {/* Different shades of green in the bank - soft blobs at edges */}
        <div
          className="absolute right-0 top-0 h-48 w-48 rounded-full opacity-30"
          style={{ background: "#0D4D3D", transform: "translate(30%, -30%)" }}
        />
        <div
          className="absolute bottom-0 left-0 h-52 w-52 rounded-full opacity-25"
          style={{ background: "#0D4D3D", transform: "translate(-35%, 35%)" }}
        />
        <div
          className="absolute left-0 top-1/2 h-36 w-36 rounded-full opacity-20"
          style={{ background: "#166534", transform: "translate(-40%, -50%)" }}
        />
        <div
          className="absolute right-0 bottom-1/3 h-32 w-32 rounded-full opacity-18"
          style={{ background: "#15803d", transform: "translate(35%, 20%)" }}
        />
        <div
          className="absolute left-1/2 top-0 h-28 w-28 rounded-full opacity-15"
          style={{ background: "#00FF7F", transform: "translate(-50%, -40%)" }}
        />
        <div
          className="absolute bottom-0 right-1/3 h-24 w-24 rounded-full opacity-12"
          style={{ background: "#22C55E", transform: "translate(30%, 45%)" }}
        />

        {/* White content card */}
        <div
          className="relative z-10 m-3 flex flex-1 flex-col overflow-hidden rounded-xl bg-white"
          style={{ minHeight: 0 }}
        >
          {/* Dark green header bar */}
          <div
            className="flex items-center justify-center px-4 py-3"
            style={{ background: "#0D4D3D" }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-white">
              Your AI Presence 2025
            </span>
          </div>

          <div className="flex flex-1 flex-col p-6" style={{ minHeight: 0 }}>
          {/* Brand section - larger circle, larger name, more spacing */}
          <div className="mb-6 flex flex-col items-center">
            <div
              className="flex items-center justify-center rounded-full border-2 border-[#0D4D3D]/30 bg-[#F0FDF4] text-[#0D4D3D]"
              style={{ width: 100, height: 100, fontSize: 36, fontWeight: 800 }}
            >
              {brandInitial}
            </div>
            <p className="mt-3 text-center text-4xl font-bold text-[#0D4D3D]">
              {brandName}
            </p>
          </div>

          {/* Score section */}
          <div className="border-b border-[#E5E7EB] pb-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
              Score
            </p>
            <p className="mt-0.5 text-6xl font-extrabold leading-none text-[#0D4D3D]">
              {score}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#6B7280]">out of 100</p>
          </div>

          {/* Two columns: Top Categories | Mentioned By */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Top Categories
              </p>
              <ul className="mt-1.5 space-y-0.5 border-t border-[#E5E7EB] pt-1.5 text-sm font-medium text-[#111827]">
                {categoriesToShow.map((item, i) => (
                  <li key={item.name}>
                    {i + 1}. {item.name}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Mentioned By
              </p>
              <ul className="mt-1.5 space-y-0.5 border-t border-[#E5E7EB] pt-1.5 text-sm font-medium text-[#111827]">
                {mentionedBy.map(({ name, mentioned }) => (
                  <li key={name}>
                    {mentioned ? "✓" : "○"} {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Rank */}
          <div className="mt-4 border-t border-[#E5E7EB] pt-3">
            <p className="text-xs font-semibold text-[#111827]">
              {rankLabel}
            </p>
          </div>

          {/* Footer - AirOps branding */}
          <div className="mt-auto flex flex-col items-center gap-0.5 pt-6">
            <p className="text-sm font-bold text-[#0D4D3D]">AirOps</p>
            <p className="text-[9px] font-medium text-[#6B7280]">
              airops.com/ai-presence
            </p>
          </div>
          </div>
        </div>
      </div>
    );
  }
);

ShareableCard.displayName = "ShareableCard";

export { ShareableCard, CARD_WIDTH, CARD_HEIGHT };
