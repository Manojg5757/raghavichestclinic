"use client";

export default function BreathingDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`w-full overflow-hidden ${flip ? "rotate-180" : ""}`}>
      <svg
        className="w-full h-12 text-accent/35"
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M0,50 Q250,50 500,50 T1000,50">
          <animate
            attributeName="d"
            values="M0,50 Q250,50 500,50 T1000,50; M0,50 Q250,20 500,50 T1000,50; M0,50 Q250,50 500,50 T1000,50"
            dur="4s"
            repeatCount="indefinite"
          />
        </path>
      </svg>
    </div>
  );
}
