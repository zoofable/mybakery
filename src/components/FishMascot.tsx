"use client";

export default function FishMascot({ className = "", size = 60 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="45" cy="50" rx="30" ry="22" fill="#FFB6C9" />
      <polygon points="75,50 95,35 95,65" fill="#FFB6C9" />
      <circle cx="35" cy="45" r="4" fill="#4A3728" />
      <circle cx="36" cy="44" r="1.5" fill="white" />
      <ellipse cx="38" cy="56" rx="5" ry="2.5" fill="#FF9FB5" opacity="0.6" />
      <path d="M 28 52 Q 32 56 36 52" stroke="#4A3728" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <ellipse cx="45" cy="50" rx="30" ry="22" fill="none" stroke="#FF9FB5" strokeWidth="1" opacity="0.5" />
      <ellipse cx="50" cy="38" rx="8" ry="3" fill="#FFDAB9" opacity="0.4" />
      <path d="M 60 40 Q 65 30 55 32" stroke="#FFB6C9" strokeWidth="2" fill="none" />
      <circle cx="22" cy="48" r="1" fill="#FFDAB9" opacity="0.6" />
    </svg>
  );
}
