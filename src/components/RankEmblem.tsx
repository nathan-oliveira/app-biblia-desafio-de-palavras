import { BookOpen, Crown, Feather, Flame, Footprints, ScrollText, Shield } from 'lucide-react';

interface RankEmblemProps {
  tier: number;
  color: string;
  size?: number;
  progressPct?: number;
  showRing?: boolean;
}

export default function RankEmblem({
  tier,
  color,
  size = 64,
  progressPct = 100,
  showRing = false,
}: RankEmblemProps) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (Math.min(100, Math.max(0, progressPct)) / 100) * circumference;

  const iconSize = Math.round(size * 0.44);

  const renderTierIcon = () => {
    switch (tier) {
      case 1:
        return <ScrollText size={iconSize} color={color} />;
      case 2:
        return <BookOpen size={iconSize} color={color} />;
      case 3:
        return <Footprints size={iconSize} color={color} />;
      case 4:
        return <Feather size={iconSize} color={color} />;
      case 5:
        return <Flame size={iconSize} color={color} />;
      case 6:
        return <Shield size={iconSize} color={color} />;
      default:
        return <Crown size={iconSize} color={color} />;
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {showRing && (
        <svg
          width={size}
          height={size}
          style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth={4}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 0.4s ease' }}
          />
        </svg>
      )}
      <div
        style={{
          width: showRing ? size - 14 : size,
          height: showRing ? size - 14 : size,
          borderRadius: '50%',
          background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.22), transparent 65%), var(--bg-muted)`,
          border: `1.5px solid ${color}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 0 18px ${color}40`,
        }}
      >
        {renderTierIcon()}
      </div>
    </div>
  );
}
