"use client";

type LockedFeatureProps = {
  children: React.ReactNode;
  onRequestTrial?: () => void;
  className?: string;
};

/**
 * Wraps premium content with blur, reduced opacity, and a centered
 * "Request a free trial" CTA. Use for gated charts/graphs.
 */
export function LockedFeature({
  children,
  onRequestTrial,
  className = "",
}: LockedFeatureProps) {
  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`}>
      {/* Locked content: blur + opacity, not interactive */}
      <div
        className="pointer-events-none select-none"
        style={{
          filter: "blur(8px)",
          opacity: 0.4,
        }}
        aria-hidden
      >
        {children}
      </div>

      {/* Centered overlay: CTA above the blur */}
      <div
        className="absolute inset-0 flex items-center justify-center z-10"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
      >
        <button
          type="button"
          onClick={onRequestTrial}
          className="rounded-lg font-semibold text-white transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-2"
          style={{
            padding: "12px 24px",
            background: "linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)",
            boxShadow: "0 4px 12px rgba(255, 107, 53, 0.3)",
            fontWeight: 600,
          }}
        >
          Request a free trial
        </button>
      </div>
    </div>
  );
}
