import React from 'react';

export const SciPlantDiagramVisual: React.FC<{
  data: { highlight: 'root' | 'stem' | 'leaf' | 'flower' | 'fruit' };
}> = ({ data }) => {
  const hi = data.highlight;
  const ring = (active: boolean) => (active ? '#FF5E7E' : 'transparent');
  return (
    <div className="w-full bg-[#F1FDF5] border-[3px] border-[#A7E6BE] rounded-3xl p-4 flex items-center justify-center">
      <svg viewBox="0 0 260 220" className="w-56 sm:w-64 h-auto drop-shadow-sm">
        {/* Sky & Soil */}
        <rect x="10" y="10" width="240" height="150" rx="18" fill="#E3F6FF" />
        <rect x="10" y="148" width="240" height="62" rx="14" fill="#C69468" stroke="#8C603A" strokeWidth="3" />
        <rect x="10" y="145" width="240" height="14" rx="6" fill="#77C96F" />

        {/* Roots */}
        <g stroke={hi === 'root' ? '#FF5E7E' : '#8A5B32'} strokeWidth={hi === 'root' ? 6 : 4} fill="none" strokeLinecap="round">
          <path d="M130 155 C128 175 110 185 95 198" />
          <path d="M130 155 C132 178 150 188 165 198" />
          <path d="M130 158 C130 175 130 190 130 202" />
          <path d="M114 176 L100 182" />
          <path d="M148 178 L162 184" />
        </g>
        {hi === 'root' && (
          <circle cx="130" cy="180" r="42" fill="none" stroke="#FF5E7E" strokeWidth="3.5" strokeDasharray="6 4" />
        )}

        {/* Stem */}
        <rect x="122" y="64" width="16" height="92" rx="6" fill="#5CB85C" stroke={hi === 'stem' ? '#FF5E7E' : '#357A35'} strokeWidth={hi === 'stem' ? 4 : 2.5} />
        {hi === 'stem' && (
          <rect x="114" y="92" width="32" height="44" rx="10" fill="none" stroke="#FF5E7E" strokeWidth="3.5" strokeDasharray="6 4" />
        )}

        {/* Leaves */}
        <g>
          <path
            d="M124 114 C90 112 72 90 78 72 C98 76 118 90 124 110 Z"
            fill="#6FD474"
            stroke={hi === 'leaf' ? '#FF5E7E' : '#357A35'}
            strokeWidth={hi === 'leaf' ? 4.5 : 2.5}
          />
          <path
            d="M136 108 C170 106 188 84 182 66 C162 70 142 84 136 104 Z"
            fill="#6FD474"
            stroke={hi === 'leaf' ? '#FF5E7E' : '#357A35'}
            strokeWidth={hi === 'leaf' ? 4.5 : 2.5}
          />
          {hi === 'leaf' && (
            <ellipse cx="182" cy="84" rx="34" ry="26" fill="none" stroke="#FF5E7E" strokeWidth="3.5" strokeDasharray="6 4" transform="rotate(-18 182 84)" />
          )}
        </g>

        {/* Flower */}
        <g transform="translate(130, 52)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-19"
              rx="10"
              ry="14"
              fill="#FFD166"
              stroke={ring(hi === 'flower') === 'transparent' ? '#C78A00' : '#FF5E7E'}
              strokeWidth={hi === 'flower' ? 3 : 2}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="12" fill="#FF8A50" stroke="#7A3A15" strokeWidth="2.5" />
          <circle cx="-4" cy="-2" r="2" fill="#4A2511" />
          <circle cx="4" cy="-2" r="2" fill="#4A2511" />
          <path d="M-4 4 Q0 7 4 4" stroke="#4A2511" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>
        {hi === 'flower' && (
          <circle cx="130" cy="52" r="38" fill="none" stroke="#FF5E7E" strokeWidth="3.5" strokeDasharray="6 4" />
        )}

        {/* Fruit */}
        <g>
          <circle cx="96" cy="126" r="15" fill="#FF5D5D" stroke={hi === 'fruit' ? '#9B1C31' : '#8C2323'} strokeWidth={hi === 'fruit' ? 4 : 2.5} />
          <circle cx="91" cy="121" r="4" fill="#FFFFFF" opacity="0.55" />
          <path d="M96 111 L101 103" stroke="#3B7A3B" strokeWidth="3" strokeLinecap="round" />
          {hi === 'fruit' && (
            <circle cx="96" cy="126" r="22" fill="none" stroke="#FF5E7E" strokeWidth="3.5" strokeDasharray="6 4" />
          )}
        </g>

        {/* Pointer badge */}
        <rect x="196" y="18" width="44" height="30" rx="12" fill="#FF5E7E" />
        <text x="218" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="Mali, sans-serif">
          ?
        </text>
      </svg>
    </div>
  );
};

export const SciBodyCardVisual: React.FC<{ data: { emoji: string; label: string } }> = ({ data }) => (
  <div className="w-full bg-[#FFF2F6] border-[3px] border-[#F6BED1] rounded-3xl p-5 flex flex-col items-center justify-center gap-2">
    <div className="w-28 h-28 bg-white rounded-3xl border-[3px] border-[#F3D1DD] shadow-[0_5px_0_#EBC0CF] flex items-center justify-center text-7xl animate-float-slow">
      {data.emoji}
    </div>
    <span className="thai-text text-sm font-bold text-[#8A3B58]">{data.label}</span>
  </div>
);

export const SciHabitatVisual: React.FC<{ data: { scene: 'pond' | 'forest' | 'beach' } }> = ({ data }) => {
  const cfg = {
    pond: { bg: '#DDF6FF', border: '#7ACCEB', icons: ['🪷', '🐟', '🦐', '🐸'], title: 'บริเวณสระน้ำ / แหล่งน้ำ' },
    forest: { bg: '#E3F8E6', border: '#7BD08E', icons: ['🌳', '🐘', '🦌', '🦜'], title: 'บริเวณป่าไม้' },
    beach: { bg: '#FFF5DC', border: '#F2C96B', icons: ['🏖️', '🐢', '🌊', '🦀'], title: 'บริเวณชายหาดทะเล' },
  }[data.scene];
  return (
    <div
      className="w-full border-[3px] rounded-3xl p-4 sm:p-5 flex flex-col items-center gap-2.5"
      style={{ background: cfg.bg, borderColor: cfg.border }}
    >
      <div className="flex items-center justify-center gap-3 sm:gap-5 text-5xl sm:text-6xl">
        {cfg.icons.map((ic, i) => (
          <span key={i} className="drop-shadow-sm">{ic}</span>
        ))}
      </div>
      <span className="thai-text text-xs sm:text-sm font-bold text-[#4A3327] bg-white/85 px-3 py-1 rounded-full">
        {cfg.title}
      </span>
    </div>
  );
};

export const SciSinkTankVisual: React.FC<{
  data: { items: { emoji: string; name: string; state: 'question' | 'sink' | 'float' }[] };
}> = ({ data }) => (
  <div className="w-full bg-[#EEF9FF] border-[3px] border-[#A8DCF5] rounded-3xl p-4 flex justify-center">
    <div className="relative w-64 h-36 bg-white border-4 border-[#6FB7DE] rounded-b-3xl rounded-t-lg overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-[#9ADDFB]/75 to-[#48A8DB]/85" />
      <div className="absolute inset-x-0 top-12 h-2 bg-white/60" />
      {data.items.map((it, i) => (
        <div
          key={i}
          className={`absolute left-1/2 -translate-x-1/2 flex flex-col items-center ${
            it.state === 'float' ? 'top-4' : it.state === 'sink' ? 'bottom-2' : 'top-9 animate-float-slow'
          }`}
        >
          <span className="text-4xl drop-shadow">{it.emoji}</span>
          <span className="text-[11px] font-bold bg-white/90 px-2 py-0.5 rounded-full text-[#155272]">
            {it.name}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export const SciSoundWaveVisual: React.FC<{ data: { source: 'drum' | 'bell'; mode: 'vibrate' | 'all-dirs' } }> = ({
  data,
}) => (
  <div className="w-full bg-[#FFF2EE] border-[3px] border-[#F6BBAE] rounded-3xl p-5 flex flex-col items-center gap-2">
    <div className="relative w-48 h-32 flex items-center justify-center">
      {data.mode === 'all-dirs' ? (
        <>
          <span className="absolute top-0 text-xl font-bold text-[#E65100]">⬆️</span>
          <span className="absolute bottom-0 text-xl font-bold text-[#E65100]">⬇️</span>
          <span className="absolute left-2 text-xl font-bold text-[#E65100]">⬅️</span>
          <span className="absolute right-2 text-xl font-bold text-[#E65100]">➡️</span>
          <span className="absolute top-2 left-8 text-lg">↖️</span>
          <span className="absolute top-2 right-8 text-lg">↗️</span>
          <span className="absolute bottom-2 left-8 text-lg">↙️</span>
          <span className="absolute bottom-2 right-8 text-lg">↘️</span>
        </>
      ) : (
        <>
          <div className="absolute w-28 h-28 rounded-full border-4 border-dashed border-[#FF7C6E]/60 animate-ping" />
          <div className="absolute w-24 h-24 rounded-full border-[3px] border-[#FF9B85]" />
        </>
      )}
      <span className="relative text-6xl drop-shadow">{data.source === 'drum' ? '🥁' : '🔔'}</span>
    </div>
    <span className="thai-text text-xs font-bold text-[#8A3526] bg-white/80 px-3 py-1 rounded-full">
      {data.mode === 'all-dirs' ? 'เสียงเดินทางออกรอบตัว!' : 'วัตถุสั่นสะเทือน ➜ เกิดเสียง!'}
    </span>
  </div>
);

export const SciRockCardVisual: React.FC<{ data: { variant: 'striped' | 'smooth' } }> = ({ data }) => (
  <div className="w-full bg-[#F2F4F6] border-[3px] border-[#CFD8DC] rounded-3xl p-5 flex items-center justify-center gap-4">
    <svg viewBox="0 0 120 90" className="w-28 h-auto drop-shadow-sm">
      {data.variant === 'smooth' ? (
        <g>
          <ellipse cx="60" cy="52" rx="46" ry="30" fill="#B0BEC5" stroke="#455A64" strokeWidth="3.5" />
          <ellipse cx="44" cy="40" rx="14" ry="7" fill="#FFFFFF" opacity="0.45" transform="rotate(-15 44 40)" />
        </g>
      ) : (
        <g>
          <polygon points="22,68 18,34 48,14 90,22 104,58 76,78 38,76" fill="#A1887F" stroke="#4E342E" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M24 44 Q60 36 96 42" stroke="#D7CCC8" strokeWidth="5" fill="none" />
          <path d="M26 58 Q62 52 98 56" stroke="#6D4C41" strokeWidth="4" fill="none" />
          <circle cx="48" cy="30" r="3" fill="#4E342E" />
          <circle cx="72" cy="65" r="2.5" fill="#4E342E" />
        </g>
      )}
    </svg>
    <span className="thai-text text-xs sm:text-sm font-bold text-[#37474F] bg-white px-3 py-1.5 rounded-2xl border border-[#CFD8DC]">
      {data.variant === 'smooth' ? 'หินกรวดกลมมน ผิวเรียบ' : 'หินมีสี ลวดลาย และผิวขรุขระ'}
    </span>
  </div>
);

export const SciSkySceneVisual: React.FC<{ data: { mode: 'day' | 'night' | 'day-moon' } }> = ({ data }) => {
  const isNight = data.mode === 'night';
  return (
    <div
      className="w-full rounded-3xl border-[3px] p-5 flex flex-col items-center gap-2 relative overflow-hidden"
      style={{
        background: isNight
          ? 'linear-gradient(180deg, #1E2952 0%, #3E4D88 100%)'
          : 'linear-gradient(180deg, #AEE3FF 0%, #E7F7FF 100%)',
        borderColor: isNight ? '#5C6BC0' : '#7BCBF2',
      }}
    >
      <div className="flex items-center justify-center gap-5 text-5xl sm:text-6xl">
        {data.mode === 'day' && (
          <>
            <span>☀️</span>
            <span>☁️</span>
          </>
        )}
        {data.mode === 'day-moon' && (
          <>
            <span>☀️</span>
            <span>☁️</span>
            <span className="opacity-45">🌙</span>
          </>
        )}
        {data.mode === 'night' && (
          <>
            <span>🌙</span>
            <span>⭐</span>
            <span>✨</span>
          </>
        )}
      </div>
      <span
        className="thai-text text-xs sm:text-sm font-bold px-3 py-1 rounded-full"
        style={{
          background: isNight ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.85)',
          color: isNight ? '#FFF7D6' : '#155272',
        }}
      >
        {data.mode === 'day'
          ? 'ท้องฟ้าเวลากลางวัน'
          : data.mode === 'day-moon'
            ? 'บางวันเห็นดวงจันทร์จาง ๆ ตอนกลางวัน!'
            : 'ท้องฟ้าเวลากลางคืน'}
      </span>
    </div>
  );
};

export const SciMaterialCardVisual: React.FC<{ data: { emoji: string; label: string } }> = ({ data }) => (
  <div className="w-full bg-[#FFF7E6] border-[3px] border-[#F4D084] rounded-3xl p-5 flex flex-col items-center justify-center gap-2">
    <div className="w-24 h-24 bg-white rounded-3xl border-[3px] border-[#F1DAA8] shadow-[0_4px_0_#E6C584] flex items-center justify-center text-6xl">
      {data.emoji}
    </div>
    <span className="thai-text text-xs sm:text-sm font-bold text-[#7A5000]">{data.label}</span>
  </div>
);
