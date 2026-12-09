import { useId } from 'react';

export function CoinIcon({ size = 18 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <radialGradient id={`coinGold-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="55%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#b87a0e" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill={`url(#coinGold-${uid})`} stroke="#8c5a06" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="7.2" fill="none" stroke="#fff6cf" strokeWidth="1" opacity="0.7" />
      <path d="M12 7.5 V16.5 M9.5 10.5 H14.5" stroke="#7a4c04" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function StreakFlameIcon({ size = 17 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`flameGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe066" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>
      <path
        d="M12.5 2 C12.5 2 18.5 6.8 18.5 13 A6.5 6.5 0 1 1 5.5 13 C5.5 9.5 7.5 6.6 9.2 5 C9 7.8 10.6 9.2 10.6 9.2 C10.6 9.2 10.2 5.4 12.5 2 Z"
        fill={`url(#flameGrad-${uid})`}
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

export function BibleBookIcon({ size = 22 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`bookCover-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="60%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#b87a0e" />
        </linearGradient>
      </defs>
      <path
        d="M2.5 6.2 C2.5 5 3.5 4.2 4.7 4.4 C7.5 4.8 10.2 5.6 12 7 C13.8 5.6 16.5 4.8 19.3 4.4 C20.5 4.2 21.5 5 21.5 6.2 V18.2 C21.5 19.2 20.6 20 19.6 19.9 C16.8 19.6 14 20.2 12 21.4 C10 20.2 7.2 19.6 4.4 19.9 C3.4 20 2.5 19.2 2.5 18.2 Z"
        fill={`url(#bookCover-${uid})`}
        stroke="#8c5a06"
        strokeWidth="1.2"
      />
      <path
        d="M4.2 6.4 C6.8 6.7 9.6 7.4 11.4 8.7 V19.3 C9.6 18.3 6.8 17.8 4.2 18 Z"
        fill="#fff8e6"
      />
      <path
        d="M19.8 6.4 C17.2 6.7 14.4 7.4 12.6 8.7 V19.3 C14.4 18.3 17.2 17.8 19.8 18 Z"
        fill="#fef0cd"
      />
      <path d="M12 8.2 V20" stroke="#b87a0e" strokeWidth="1.2" />
      <path d="M15.2 7.2 V14.5 L16.6 13.3 L18 14.5 V6.8 Z" fill="#dc2626" />
    </svg>
  );
}

export function PlayBadgeIcon({ size = 20, dark = true }: { size?: number; dark?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle
        cx="12"
        cy="12"
        r="10"
        fill={dark ? 'rgba(20, 14, 4, 0.18)' : 'rgba(245, 196, 81, 0.2)'}
        stroke={dark ? 'rgba(20, 14, 4, 0.35)' : '#f5c451'}
        strokeWidth="1.4"
      />
      <path
        d="M9.8 7.8 C9.8 7.2 10.5 6.9 11 7.2 L17.2 11.2 C17.7 11.5 17.7 12.3 17.2 12.6 L11 16.6 C10.5 16.9 9.8 16.6 9.8 16 Z"
        fill={dark ? '#1c1204' : '#ffe08a'}
      />
    </svg>
  );
}

export function MapPinGoldIcon({ size = 19 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`pinGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe58f" />
          <stop offset="55%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#b87a0e" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5 C7.6 2.5 4.2 5.9 4.2 10.2 C4.2 15.6 10.6 21 11.5 21.7 C11.8 21.9 12.2 21.9 12.5 21.7 C13.4 21 19.8 15.6 19.8 10.2 C19.8 5.9 16.4 2.5 12 2.5 Z"
        fill={`url(#pinGrad-${uid})`}
        stroke="#8c5a06"
        strokeWidth="1.2"
      />
      <circle cx="12" cy="10" r="3.4" fill="#1e1730" stroke="#fff6cf" strokeWidth="1" />
      <circle cx="12" cy="10" r="1.4" fill="#ffe58f" />
    </svg>
  );
}

export function CalendarGoldIcon({ size = 19 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`calTop-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <rect x="3" y="5" width="18" height="16" rx="3.2" fill="#2b2442" stroke="#f5c451" strokeWidth="1.3" />
      <path d="M3 8.2 C3 6.4 4.4 5 6.2 5 H17.8 C19.6 5 21 6.4 21 8.2 V10 H3 Z" fill={`url(#calTop-${uid})`} />
      <path d="M8 3.2 V6.4 M16 3.2 V6.4" stroke="#ffe58f" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M12 12.2 L12.9 14.3 L15.2 14.5 L13.4 16 L14 18.2 L12 17 L10 18.2 L10.6 16 L8.8 14.5 L11.1 14.3 Z"
        fill="#ffe066"
      />
    </svg>
  );
}

export function GiftBoxIcon({ size = 19 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`giftBody-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <rect x="4" y="10" width="16" height="10.5" rx="2.2" fill={`url(#giftBody-${uid})`} stroke="#fde68a" strokeWidth="1.2" />
      <rect x="3" y="7.5" width="18" height="3.6" rx="1.4" fill="#fbbf24" stroke="#fef3c7" strokeWidth="1" />
      <rect x="10.6" y="7.5" width="2.8" height="13" fill="#fff3b0" />
      <path
        d="M12 7.5 C9.2 7.5 7.4 5.8 8.2 4.3 C9 2.9 11.2 4.3 12 7.5 Z M12 7.5 C14.8 7.5 16.6 5.8 15.8 4.3 C15 2.9 12.8 4.3 12 7.5 Z"
        fill="#ffe066"
        stroke="#b45309"
        strokeWidth="1"
      />
    </svg>
  );
}

export function CompassGoldIcon({ size = 22 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`compRim-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe58f" />
          <stop offset="55%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill={`url(#compRim-${uid})`} stroke="#78350f" strokeWidth="1.2" />
      <circle cx="12" cy="12" r="7.2" fill="#1b1830" />
      <polygon points="15.8,8.2 13.3,13.3 8.2,15.8 10.7,10.7" fill="#f5c451" />
      <polygon points="15.8,8.2 13.3,13.3 10.7,10.7" fill="#ef4444" />
      <circle cx="12" cy="12" r="1.3" fill="#fff8dc" />
    </svg>
  );
}

export function TrophyGoldIcon({ size = 22 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`trophyGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="50%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#b87a0e" />
        </linearGradient>
      </defs>
      <path d="M6.5 5.5 H4.2 C3.4 5.5 3 6.2 3.2 7 C3.7 9.4 5.2 11 7.2 11.4" fill="none" stroke="#f5c451" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17.5 5.5 H19.8 C20.6 5.5 21 6.2 20.8 7 C20.3 9.4 18.8 11 16.8 11.4" fill="none" stroke="#f5c451" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M6.8 4 H17.2 V9.5 C17.2 12.6 14.9 14.8 12 14.8 C9.1 14.8 6.8 12.6 6.8 9.5 Z"
        fill={`url(#trophyGrad-${uid})`}
        stroke="#8c5a06"
        strokeWidth="1.2"
      />
      <rect x="10.6" y="14.8" width="2.8" height="3.2" fill="#d97706" />
      <rect x="7.5" y="18" width="9" height="2.6" rx="1.2" fill={`url(#trophyGrad-${uid})`} stroke="#8c5a06" strokeWidth="1" />
      <path d="M9.5 6.8 H14.5" stroke="#fff8dc" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function RibbonMedalIcon({ size = 22 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <radialGradient id={`medalGrad-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="60%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#b87a0e" />
        </radialGradient>
      </defs>
      <path d="M8 14 L6.5 21.5 L10 19.5 L12 21.5 L12 14.5 Z" fill="#dc2626" />
      <path d="M16 14 L17.5 21.5 L14 19.5 L12 21.5 L12 14.5 Z" fill="#b91c1c" />
      <circle cx="12" cy="9.5" r="6.8" fill={`url(#medalGrad-${uid})`} stroke="#8c5a06" strokeWidth="1.3" />
      <path
        d="M12 5.4 L13.1 7.7 L15.6 8 L13.8 9.8 L14.2 12.2 L12 11 L9.8 12.2 L10.2 9.8 L8.4 8 L10.9 7.7 Z"
        fill="#fff8dc"
      />
    </svg>
  );
}

export function ReviewCyanIcon({ size = 22 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`cyanGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="60%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="9.5" fill="rgba(56, 189, 248, 0.16)" stroke={`url(#cyanGrad-${uid})`} strokeWidth="1.4" />
      <path
        d="M8.5 9.2 A4.8 4.8 0 1 1 7.4 13.5"
        fill="none"
        stroke={`url(#cyanGrad-${uid})`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <polygon points="6.2,6.4 10.6,7.2 7.6,10.8" fill="#7dd3fc" />
    </svg>
  );
}

export function SparkleStarIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path
        d="M12 2 L14.4 9.2 L21.8 12 L14.4 14.8 L12 22 L9.6 14.8 L2.2 12 L9.6 9.2 Z"
        fill="#ffe066"
        stroke="#b45309"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CelebrationIcon({ size = 21 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path
        d="M4.2 19.8 L8.4 8.8 L15.2 15.6 Z"
        fill="#dc2626"
        stroke="#451a03"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M6.8 13 L11 17.2" stroke="#fef08a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8.1 9.8 L14.2 15.9" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
      <path d="M12 4.5 C13.2 5.8 13 7.6 11.6 8.8" fill="none" stroke="#1d4ed8" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16.5 4.2 L17.3 6.2 L19.4 6.5 L17.8 7.9 L18.2 10 L16.5 8.9 L14.8 10 L15.2 7.9 L13.6 6.5 L15.7 6.2 Z" fill="#fef08a" stroke="#78350f" strokeWidth="0.8" />
      <circle cx="19.5" cy="12.5" r="1.4" fill="#16a34a" stroke="#14532d" strokeWidth="0.6" />
      <circle cx="9" cy="4.8" r="1.2" fill="#2563eb" />
      <path d="M19.5 16.5 L21.2 17.5" stroke="#7c2d12" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function ScissorsGoldIcon({ size = 20 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`scisGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="60%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#b87a0e" />
        </linearGradient>
      </defs>
      <circle cx="6.5" cy="6.5" r="2.8" fill="none" stroke={`url(#scisGrad-${uid})`} strokeWidth="2.1" />
      <circle cx="6.5" cy="17.5" r="2.8" fill="none" stroke={`url(#scisGrad-${uid})`} strokeWidth="2.1" />
      <path d="M8.8 8.3 L19.5 17.2" stroke={`url(#scisGrad-${uid})`} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M8.8 15.7 L19.5 6.8" stroke={`url(#scisGrad-${uid})`} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12.6" cy="12" r="1.2" fill="#fff8dc" />
    </svg>
  );
}

export function ReferenceEyeIcon({ size = 20 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`eyeGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <path
        d="M2.4 12 C4.8 7.5 8.2 5.5 12 5.5 C15.8 5.5 19.2 7.5 21.6 12 C19.2 16.5 15.8 18.5 12 18.5 C8.2 18.5 4.8 16.5 2.4 12 Z"
        fill="rgba(56, 189, 248, 0.22)"
        stroke={`url(#eyeGrad-${uid})`}
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="3.4" fill={`url(#eyeGrad-${uid})`} />
      <circle cx="12" cy="12" r="1.4" fill="#0f172a" />
      <circle cx="13" cy="11" r="0.7" fill="#ffffff" />
    </svg>
  );
}

export function SkipGoldIcon({ size = 20 }: { size?: number }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`skipGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="55%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#b87a0e" />
        </linearGradient>
      </defs>
      <path
        d="M5 6.4 C5 5.6 5.9 5.2 6.5 5.6 L14.5 11.2 C15 11.6 15 12.4 14.5 12.8 L6.5 18.4 C5.9 18.8 5 18.4 5 17.6 Z"
        fill={`url(#skipGrad-${uid})`}
        stroke="#8c5a06"
        strokeWidth="1"
      />
      <rect x="16.5" y="5.8" width="2.8" height="12.4" rx="1.2" fill={`url(#skipGrad-${uid})`} stroke="#8c5a06" strokeWidth="0.8" />
    </svg>
  );
}
