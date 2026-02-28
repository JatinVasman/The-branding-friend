"use client";

import { ReactNode } from "react";

interface StarBorderButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function StarBorderButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
}: StarBorderButtonProps) {
  const baseClasses =
    "relative inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full overflow-hidden transition-all duration-300 group";

  const variantClasses =
    variant === "primary"
      ? "bg-gradient-to-r from-violet-600 to-purple-400 text-white hover:shadow-xl hover:shadow-violet-500/25 hover:scale-[1.02]"
      : "bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:shadow-lg hover:scale-[1.02]";

  const content = (
    <>
      {/* Animated star border */}
      <span className="absolute inset-0 overflow-hidden rounded-full">
        <span
          className="absolute inset-[-200%] animate-spin-slow"
          style={{
            background:
              variant === "primary"
                ? "conic-gradient(from 0deg, transparent 0%, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%, transparent 100%)"
                : "conic-gradient(from 0deg, transparent 0%, transparent 30%, rgba(79,58,224,0.3) 50%, transparent 70%, transparent 100%)",
          }}
        />
      </span>
      <span
        className={`relative z-10 flex items-center gap-2 ${
          variant === "primary" ? "" : ""
        }`}
      >
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`${baseClasses} ${variantClasses} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
}
