export function CoinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <radialGradient id="coinGold" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="55%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#b87a0e" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#coinGold)" stroke="#8c5a06" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="7.2" fill="none" stroke="#fff6cf" strokeWidth="1" opacity="0.7" />
      <path d="M12 7.5 V16.5 M9.5 10.5 H14.5" stroke="#7a4c04" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function StreakFlameIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id="flameGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe066" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>
      <path
        d="M12.5 2 C12.5 2 18.5 6.8 18.5 13 A6.5 6.5 0 1 1 5.5 13 C5.5 9.5 7.5 6.6 9.2 5 C9 7.8 10.6 9.2 10.6 9.2 C10.6 9.2 10.2 5.4 12.5 2 Z"
        fill="url(#flameGrad)"
      />
      <path
        d="M12 11.5 C12 11.5 14.8 13.6 14.8 16.2 A2.8 2.8 0 1 1 9.2 16.2 C9.2 14.5 10.5 13 12 11.5 Z"
        fill="#fff3b0"
        opacity="0.9"
      />
    </svg>
  );
}

export function ChestIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <rect x="3" y="8" width="18" height="12" rx="2.5" fill="#9c6224" stroke="#f5c451" strokeWidth="1.5" />
      <path d="M3 11 H21" stroke="#f5c451" strokeWidth="2" />
      <path d="M5 8 C5 5 19 5 19 8" fill="#b87a0e" stroke="#f5c451" strokeWidth="1.4" />
      <rect x="10.2" y="10" width="3.6" height="4.2" rx="1" fill="#ffe58f" />
    </svg>
  );
}
