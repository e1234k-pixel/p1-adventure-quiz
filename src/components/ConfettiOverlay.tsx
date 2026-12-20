import React, { useMemo } from 'react';

interface ConfettiOverlayProps {
  active: boolean;
  seed?: number;
  count?: number;
}

const COLORS = ['#FF7C6E', '#FFD166', '#6AD49B', '#5AB9EA', '#FF8FAB', '#B388FF', '#FFA726'];
const SHAPES = ['●', '■', '★', '◆', '♥'];

export const ConfettiOverlay: React.FC<ConfettiOverlayProps> = ({ active, seed = 1, count = 28 }) => {
  const pieces = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const r1 = Math.abs(Math.sin((i + 1) * 12.9898 + seed * 78.233));
      const r2 = Math.abs(Math.cos((i + 1) * 41.231 + seed * 19.73));
      const r3 = Math.abs(Math.sin((i + 3) * 9.13 + seed * 5.71));
      return {
        id: i,
        left: `${Math.round(r1 * 96) + 2}%`,
        dx: `${Math.round((r2 - 0.5) * 160)}px`,
        rot: `${Math.round(r3 * 720 - 360)}deg`,
        dur: `${(1.3 + r2 * 1.1).toFixed(2)}s`,
        delay: `${(r3 * 0.25).toFixed(2)}s`,
        color: COLORS[i % COLORS.length],
        shape: SHAPES[i % SHAPES.length],
        size: 14 + Math.round(r1 * 12),
      };
    });
  }, [seed, count]);

  if (!active) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-[90]">
      {pieces.map((p) => (
        <span
          key={`${seed}-${p.id}`}
          className="confetti-piece font-bold"
          style={
            {
              left: p.left,
              color: p.color,
              fontSize: `${p.size}px`,
              animationDelay: p.delay,
              '--dx': p.dx,
              '--rot': p.rot,
              '--dur': p.dur,
            } as React.CSSProperties
          }
        >
          {p.shape}
        </span>
      ))}
    </div>
  );
};
