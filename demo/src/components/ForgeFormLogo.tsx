type ForgeFormLogoProps = {
  size?: number;
  className?: string;
  variant?: 'icon' | 'full';
  theme?: 'dark' | 'light';
};

export const ForgeFormLogo = ({
  size = 48,
  className = '',
  variant = 'icon',
  theme = 'dark',
}: ForgeFormLogoProps) => {
  const isDark = theme === 'dark';
  const bodyColor = isDark ? '#fafafa' : '#18181b';
  const bgColor = isDark ? '#18181b' : '#fafafa';
  const snoutColor = isDark ? '#d4d4d8' : '#27272a';
  const textColor = isDark ? '#fafafa' : '#18181b';
  const subtextColor = isDark ? '#71717a' : '#a1a1aa';

  if (variant === 'full') {
    const scale = size / 72;
    return (
      <svg
        width={280 * scale}
        height={72 * scale}
        viewBox="0 0 280 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <defs>
          <linearGradient id="badge-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        <g transform="translate(0, 8)">
          <rect x="16" y="4" width="2" height="18" rx="1" fill={bodyColor} transform="rotate(-12 17 13)" />
          <rect x="24" y="0" width="2.5" height="22" rx="1.25" fill={bodyColor} transform="rotate(-4 25.25 11)" />
          <rect x="33" y="-2" width="3" height="26" rx="1.5" fill={bodyColor} />
          <rect x="42" y="0" width="2.5" height="22" rx="1.25" fill={bodyColor} transform="rotate(4 43.25 11)" />
          <rect x="50" y="4" width="2" height="18" rx="1" fill={bodyColor} transform="rotate(12 51 13)" />

          <ellipse cx="36" cy="38" rx="26" ry="16" fill={bodyColor} />
          <ellipse cx="14" cy="40" rx="12" ry="10" fill={bodyColor} />
          <ellipse cx="4" cy="42" rx="5" ry="3.5" fill={snoutColor} />
          <circle cx="2" cy="41" r="2" fill={bgColor} />
          <circle cx="16" cy="36" r="4" fill={bgColor} />
          <circle cx="17.5" cy="36" r="2.5" fill={bodyColor} />
          <circle cx="18.5" cy="35" r="1" fill={bgColor} />

          <circle cx="56" cy="18" r="11" fill="url(#badge-gradient)" />
          <path d="M51 18 L54.5 21.5 L62 14" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <text
          x="80"
          y="40"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="32"
          fontWeight="700"
          fill={textColor}
          letterSpacing="-0.5"
        >
          Form
        </text>
        <text
          x="80"
          y="58"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="14"
          fontWeight="500"
          fill={subtextColor}
          letterSpacing="0.3"
        >
          by Forge
        </text>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="check-icon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      <rect width="64" height="64" rx="14" fill={bgColor} />

      <rect x="18" y="8" width="2" height="14" rx="1" fill={bodyColor} transform="rotate(-10 19 15)" />
      <rect x="26" y="6" width="2.5" height="16" rx="1.25" fill={bodyColor} />
      <rect x="34" y="6" width="2.5" height="16" rx="1.25" fill={bodyColor} />
      <rect x="42" y="8" width="2" height="14" rx="1" fill={bodyColor} transform="rotate(10 43 15)" />

      <ellipse cx="32" cy="36" rx="20" ry="12" fill={bodyColor} />
      <ellipse cx="14" cy="38" rx="10" ry="8" fill={bodyColor} />
      <ellipse cx="6" cy="40" rx="4" ry="2.5" fill={snoutColor} />
      <circle cx="4" cy="39" r="1.5" fill={bgColor} />
      <circle cx="16" cy="35" r="3" fill={bgColor} />
      <circle cx="17" cy="34" r="1" fill={bodyColor} />

      <circle cx="52" cy="16" r="10" fill="url(#check-icon)" />
      <path d="M47 16 L50 19 L58 11" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
