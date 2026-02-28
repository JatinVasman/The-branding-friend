"use client";

import dynamic from "next/dynamic";
import StarBorderButton from "@/components/StarBorderButton";

const LiquidEther = dynamic(
  () => import("@/components/animations/tsx/LiquidEther"),
  { ssr: false },
);

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background animation */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <LiquidEther
          colors={["#a58964ff", "#755173ff", "#95869eff"]}
          mouseForce={15}
          cursorSize={80}
          isViscous
          viscous={25}
          iterationsViscous={16}
          iterationsPoisson={16}
          resolution={0.35}
          isBounce={false}
          autoDemo
          autoSpeed={0.4}
          autoIntensity={1.8}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto hero-fade-in">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          Creative Strategies
          <br />
          That Build <span className="gradient-text">Iconic Brands</span>
        </h1>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <StarBorderButton href="/#contact" variant="primary">
            Start Your Project
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </StarBorderButton>
          <StarBorderButton href="/#work" variant="secondary">
            View Our Work
          </StarBorderButton>
        </div>
      </div>
    </section>
  );
}
