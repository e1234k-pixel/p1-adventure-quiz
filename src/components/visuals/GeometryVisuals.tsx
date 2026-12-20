import React from 'react';

export type Shape3D = 'sphere' | 'box' | 'cylinder' | 'cone';
export type Shape2D = 'circle' | 'oval' | 'triangle' | 'square' | 'rect';

export const SvgShape3D: React.FC<{ shape: Shape3D; color?: string; size?: number }> = ({
  shape,
  color = '#5AB9EA',
  size = 96,
}) => {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm shrink-0">
      {shape === 'sphere' && (
        <g>
          <defs>
            <radialGradient id={`sph-${color.replace('#', '')}`} cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="35%" stopColor={color} />
              <stop offset="100%" stopColor="#3B2A22" stopOpacity="0.5" />
            </radialGradient>
          </defs>
          <ellipse cx="50" cy="87" rx="28" ry="6" fill="#3B2A22" opacity="0.14" />
          <circle cx="50" cy="50" r="36" fill={color} stroke="#3B2A22" strokeWidth="3.2" />
          <circle cx="50" cy="50" r="34.5" fill={`url(#sph-${color.replace('#', '')})`} opacity="0.55" />
          <ellipse cx="38" cy="36" rx="9" ry="5" fill="#FFFFFF" opacity="0.7" transform="rotate(-25 38 36)" />
        </g>
      )}
      {shape === 'box' && (
        <g stroke="#3B2A22" strokeWidth="3" strokeLinejoin="round">
          <ellipse cx="50" cy="89" rx="34" ry="5.5" fill="#3B2A22" opacity="0.14" stroke="none" />
          {/* Front */}
          <polygon points="18,38 66,38 66,82 18,82" fill={color} />
          {/* Top */}
          <polygon points="18,38 36,20 84,20 66,38" fill={color} opacity="0.72" />
          <polygon points="18,38 36,20 84,20 66,38" fill="#FFFFFF" opacity="0.32" stroke="none" />
          {/* Side */}
          <polygon points="66,38 84,20 84,64 66,82" fill={color} />
          <polygon points="66,38 84,20 84,64 66,82" fill="#000000" opacity="0.18" stroke="none" />
          <polygon points="18,38 66,38 66,82 18,82" fill="none" />
          <polygon points="18,38 36,20 84,20 66,38" fill="none" />
          <polygon points="66,38 84,20 84,64 66,82" fill="none" />
        </g>
      )}
      {shape === 'cylinder' && (
        <g stroke="#3B2A22" strokeWidth="3" strokeLinejoin="round">
          <ellipse cx="50" cy="88" rx="30" ry="6" fill="#3B2A22" opacity="0.14" stroke="none" />
          <path d="M 22 28 L 22 74 A 28 11 0 0 0 78 74 L 78 28 Z" fill={color} />
          <rect x="28" y="34" width="8" height="36" rx="4" fill="#FFFFFF" opacity="0.35" stroke="none" />
          <ellipse cx="50" cy="28" rx="28" ry="11" fill={color} />
          <ellipse cx="50" cy="28" rx="26" ry="9.5" fill="#FFFFFF" opacity="0.3" stroke="none" />
          <path d="M 22 28 L 22 74 A 28 11 0 0 0 78 74 L 78 28" fill="none" />
        </g>
      )}
      {shape === 'cone' && (
        <g stroke="#3B2A22" strokeWidth="3" strokeLinejoin="round">
          <ellipse cx="50" cy="88" rx="32" ry="6" fill="#3B2A22" opacity="0.14" stroke="none" />
          <path d="M 50 14 L 18 76 A 32 11 0 0 0 82 76 Z" fill={color} />
          <path d="M 50 14 L 30 78 L 40 80 Z" fill="#FFFFFF" opacity="0.32" stroke="none" />
          <path d="M 50 14 L 68 78 L 82 76 Z" fill="#000000" opacity="0.14" stroke="none" />
          <path d="M 50 14 L 18 76 A 32 11 0 0 0 82 76 Z" fill="none" />
        </g>
      )}
    </svg>
  );
};

export const SvgShape2D: React.FC<{
  shape: Shape2D;
  color?: string;
  size?: number;
  showNumbers?: boolean;
}> = ({ shape, color = '#6AD49B', size = 120, showNumbers = false }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className="drop-shadow-sm shrink-0">
      {shape === 'triangle' && (
        <g>
          <polygon points="60,16 106,96 14,96" fill={color} stroke="#3B2A22" strokeWidth="4" strokeLinejoin="round" />
          {showNumbers && (
            <>
              <circle cx="60" cy="16" r="7" fill="#FFD166" stroke="#3B2A22" strokeWidth="2.5" />
              <circle cx="106" cy="96" r="7" fill="#FFD166" stroke="#3B2A22" strokeWidth="2.5" />
              <circle cx="14" cy="96" r="7" fill="#FFD166" stroke="#3B2A22" strokeWidth="2.5" />
            </>
          )}
        </g>
      )}
      {shape === 'square' && (
        <g>
          <rect x="20" y="20" width="80" height="80" rx="4" fill={color} stroke="#3B2A22" strokeWidth="4" />
          {showNumbers && (
            <>
              <circle cx="20" cy="20" r="7" fill="#FF7C6E" stroke="#3B2A22" strokeWidth="2.5" />
              <circle cx="100" cy="20" r="7" fill="#FF7C6E" stroke="#3B2A22" strokeWidth="2.5" />
              <circle cx="20" cy="100" r="7" fill="#FF7C6E" stroke="#3B2A22" strokeWidth="2.5" />
              <circle cx="100" cy="100" r="7" fill="#FF7C6E" stroke="#3B2A22" strokeWidth="2.5" />
            </>
          )}
        </g>
      )}
      {shape === 'rect' && (
        <g>
          <rect x="10" y="28" width="100" height="64" rx="4" fill={color} stroke="#3B2A22" strokeWidth="4" />
          {showNumbers && (
            <>
              <circle cx="10" cy="28" r="7" fill="#FF7C6E" stroke="#3B2A22" strokeWidth="2.5" />
              <circle cx="110" cy="28" r="7" fill="#FF7C6E" stroke="#3B2A22" strokeWidth="2.5" />
              <circle cx="10" cy="92" r="7" fill="#FF7C6E" stroke="#3B2A22" strokeWidth="2.5" />
              <circle cx="110" cy="92" r="7" fill="#FF7C6E" stroke="#3B2A22" strokeWidth="2.5" />
            </>
          )}
        </g>
      )}
      {shape === 'circle' && (
        <circle cx="60" cy="60" r="44" fill={color} stroke="#3B2A22" strokeWidth="4" />
      )}
      {shape === 'oval' && (
        <ellipse cx="60" cy="60" rx="50" ry="33" fill={color} stroke="#3B2A22" strokeWidth="4" />
      )}
    </svg>
  );
};

export const MiniShapeChoice: React.FC<{
  shape: Shape2D | Shape3D;
  color: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ shape, color, size = 'md' }) => {
  const px = size === 'sm' ? 32 : size === 'lg' ? 56 : 44;
  if (shape === 'sphere' || shape === 'box' || shape === 'cylinder' || shape === 'cone') {
    return <SvgShape3D shape={shape} color={color} size={px} />;
  }
  return <SvgShape2D shape={shape} color={color} size={px} />;
};

const SHAPE_COLORS: Record<Shape3D, string> = {
  sphere: '#FF7C6E',
  box: '#6AD49B',
  cylinder: '#5AB9EA',
  cone: '#FFD166',
};

export const Geom3DCountVisual: React.FC<{ data: { items: Shape3D[] } }> = ({ data }) => (
  <div className="w-full bg-[#F7F2FF] border-[3px] border-[#D7C6FA] rounded-3xl p-4 sm:p-5">
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      {data.items.map((sh, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border-2 border-[#E6DBFB] p-1.5 shadow-sm flex items-center justify-center"
        >
          <SvgShape3D shape={sh} color={SHAPE_COLORS[sh]} size={64} />
        </div>
      ))}
    </div>
  </div>
);

export const GeomPatternVisual: React.FC<{
  data: { seq: ({ shape: Shape2D; color: string; size?: 'sm' | 'md' | 'lg' } | null)[] };
}> = ({ data }) => (
  <div className="w-full bg-[#FFFDF2] border-[3px] border-[#F2DC9B] rounded-3xl p-4 sm:p-5">
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      {data.seq.map((item, idx) =>
        item ? (
          <div
            key={idx}
            className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl border-2 border-[#EFE2C6] flex items-center justify-center shadow-sm"
          >
            <SvgShape2D
              shape={item.shape}
              color={item.color}
              size={item.size === 'sm' ? 32 : item.size === 'lg' ? 62 : 48}
            />
          </div>
        ) : (
          <div
            key={idx}
            className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FFF3CC] rounded-2xl border-[3px] border-dashed border-[#E6A922] flex items-center justify-center font-display font-bold text-3xl text-[#C48200] animate-pulse"
          >
            ?
          </div>
        )
      )}
    </div>
  </div>
);

export const OBJECT_EMOJI_MAP: Record<string, string> = {
  ball: '⚽',
  giftbox: '🎁',
  cone: '🚧',
  can: '🥫',
  dice: '🎲',
  icecream: '🍦',
  orange: '🍊',
  milk: '🧃',
  watermelon: '🍉',
  partyhat: '🥳',
  clock: '⏰',
  flag: '🚩',
  egg: '🥚',
  donut: '🍩',
  book: '📘',
  pizza: '🍕',
  // Thai pic keys
  bee: '🐝',
  chicken: '🐔',
  turtle: '🐢',
  fish: '🐟',
  leaf: '🍃',
  snake: '🐍',
  pig: '🐷',
  crab: '🦀',
  eye: '👁️',
  bow: '🎀',
  crow: '🐦‍⬛',
  tiger: '🐯',
  horse: '🐴',
  boat: '⛵',
  table: '🪵',
  bag: '👜',
  chair: '🪑',
  shirt: '👕',
  bat: '🦇',
  shrimp: '🦐',
  spoon: '🥄',
  cat: '🐱',
  frog: '🐸',
  duck: '🦆',
  cucumber: '🥒',
  pin: '📌',
};

export const GeomOddOneVisual: React.FC<{ data: { items: { label: string; picKey: string }[] } }> = ({ data }) => (
  <div className="w-full bg-[#F7F2FF] border-[3px] border-[#D7C6FA] rounded-3xl p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
    {data.items.map((it) => (
      <div
        key={it.label}
        className="bg-white border-2 border-[#E4D7FB] rounded-2xl p-3 flex flex-col items-center justify-center gap-1 shadow-sm"
      >
        <span className="text-5xl sm:text-6xl leading-none">{OBJECT_EMOJI_MAP[it.picKey] || '✨'}</span>
        <span className="thai-text text-xs sm:text-sm font-bold text-[#4A3327] mt-1">{it.label}</span>
      </div>
    ))}
  </div>
);
