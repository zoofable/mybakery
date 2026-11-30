"use client";

const icons = {
  cupcake: (
    <>
      <rect x="30" y="50" width="40" height="30" rx="4" fill="#FFDAB9" />
      <ellipse cx="50" cy="50" rx="24" ry="14" fill="#FFB6C9" />
      <ellipse cx="50" cy="38" rx="18" ry="12" fill="#FF9FB5" />
      <circle cx="50" cy="32" r="4" fill="#FF6B8A" />
      <circle cx="42" cy="42" r="2" fill="#FFDAB9" opacity="0.8" />
      <circle cx="56" cy="40" r="1.5" fill="#FFDAB9" opacity="0.8" />
    </>
  ),
  cake: (
    <>
      <rect x="25" y="45" width="50" height="30" rx="6" fill="#FFB6C9" />
      <rect x="30" y="38" width="40" height="12" rx="4" fill="#FF9FB5" />
      <rect x="47" y="20" width="6" height="20" rx="2" fill="#FFDAB9" />
      <ellipse cx="50" cy="18" rx="5" ry="6" fill="#FFD700" opacity="0.8" />
      <ellipse cx="50" cy="45" rx="20" ry="3" fill="#FFDAB9" opacity="0.5" />
    </>
  ),
  cookie: (
    <>
      <circle cx="50" cy="50" r="24" fill="#FFDAB9" />
      <circle cx="50" cy="50" r="22" fill="#F5C99D" />
      <circle cx="42" cy="44" r="3" fill="#8B6F5E" />
      <circle cx="55" cy="42" r="2.5" fill="#8B6F5E" />
      <circle cx="48" cy="56" r="3" fill="#8B6F5E" />
      <circle cx="58" cy="54" r="2" fill="#8B6F5E" />
      <circle cx="40" cy="55" r="2" fill="#8B6F5E" opacity="0.7" />
    </>
  ),
  croissant: (
    <>
      <path d="M25 55 Q35 30 50 35 Q65 30 75 55 Q65 65 50 60 Q35 65 25 55Z" fill="#FFDAB9" />
      <path d="M30 52 Q40 35 50 38 Q60 35 70 52" fill="none" stroke="#E8B878" strokeWidth="2" />
      <path d="M35 50 Q45 38 55 40 Q62 38 65 50" fill="none" stroke="#E8B878" strokeWidth="1.5" opacity="0.6" />
    </>
  ),
  whisk: (
    <>
      <rect x="48" y="15" width="4" height="35" rx="2" fill="#D4A88C" />
      <ellipse cx="50" cy="60" rx="14" ry="20" fill="none" stroke="#C0C0C0" strokeWidth="2.5" />
      <ellipse cx="50" cy="60" rx="8" ry="16" fill="none" stroke="#C0C0C0" strokeWidth="2" opacity="0.6" />
      <ellipse cx="50" cy="60" rx="3" ry="12" fill="none" stroke="#C0C0C0" strokeWidth="1.5" opacity="0.4" />
    </>
  ),
  heart: (
    <>
      <path d="M50 75 C20 55 15 35 30 28 C40 23 50 32 50 38 C50 32 60 23 70 28 C85 35 80 55 50 75Z" fill="#FFB6C9" />
      <path d="M50 75 C20 55 15 35 30 28 C40 23 50 32 50 38 C50 32 60 23 70 28 C85 35 80 55 50 75Z" fill="none" stroke="#FF9FB5" strokeWidth="1" opacity="0.5" />
      <ellipse cx="38" cy="38" rx="6" ry="4" fill="white" opacity="0.3" transform="rotate(-30 38 38)" />
    </>
  ),
};

type IconName = keyof typeof icons;
const iconNames: IconName[] = ["cupcake", "cake", "cookie", "croissant", "whisk", "heart"];

export default function BakeryIcon({ className = "", size = 60, variant }: { className?: string; size?: number; variant?: IconName }) {
  const pick = variant ?? iconNames[Math.abs(size * 7) % iconNames.length];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      {icons[pick]}
    </svg>
  );
}
