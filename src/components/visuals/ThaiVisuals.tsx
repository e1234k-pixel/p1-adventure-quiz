import React from 'react';
import { OBJECT_EMOJI_MAP } from './GeometryVisuals';

// Crisp custom SVG picture for words whose emoji can be ambiguous for Grade 1 kids
export const ThaiPictureGlyph: React.FC<{ picKey: string; size?: number }> = ({ picKey, size = 76 }) => {
  if (picKey === 'table') {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" aria-label="โต๊ะ">
        <rect x="12" y="34" width="76" height="14" rx="5" fill="#D4955B" stroke="#5A391E" strokeWidth="3.5" />
        <rect x="20" y="48" width="10" height="36" rx="3" fill="#B6783F" stroke="#5A391E" strokeWidth="3" />
        <rect x="70" y="48" width="10" height="36" rx="3" fill="#B6783F" stroke="#5A391E" strokeWidth="3" />
        <rect x="30" y="54" width="40" height="8" rx="2" fill="#E3AD78" stroke="#5A391E" strokeWidth="2.5" />
      </svg>
    );
  }
  if (picKey === 'cone') {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" aria-label="กรวยจราจร">
        <rect x="14" y="76" width="72" height="12" rx="4" fill="#FF7043" stroke="#5A281A" strokeWidth="3" />
        <polygon points="50,14 74,76 26,76" fill="#FF8A50" stroke="#5A281A" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="41,38 59,38 64,51 36,51" fill="#FFFFFF" />
        <polygon points="33,59 67,59 71,69 29,69" fill="#FFFFFF" />
      </svg>
    );
  }
  const emoji = OBJECT_EMOJI_MAP[picKey] || '✨';
  return (
    <span
      className="leading-none select-none inline-flex items-center justify-center"
      style={{ fontSize: `${Math.round(size * 0.85)}px` }}
    >
      {emoji}
    </span>
  );
};

export const ThaiPicVisual: React.FC<{ data: { picKey: string; label?: string } }> = ({ data }) => (
  <div className="w-full bg-gradient-to-b from-[#FFF7FA] to-[#FFFDF5] border-[3px] border-[#F6CADB] rounded-3xl p-5 flex flex-col items-center justify-center gap-2">
    <div className="w-28 h-28 sm:w-32 sm:h-32 bg-white rounded-3xl border-[3px] border-[#F2D9E3] shadow-[0_5px_0_#EAC6D4] flex items-center justify-center animate-float-slow">
      <ThaiPictureGlyph picKey={data.picKey} size={88} />
    </div>
    {data.label && (
      <span className="thai-text text-xs sm:text-sm font-bold text-[#8A4A63]">{data.label}</span>
    )}
  </div>
);

export const ThaiWordCardVisual: React.FC<{
  data: { word: string; highlightChar?: string; sub?: string; color?: string };
}> = ({ data }) => {
  const chars = Array.from(data.word);
  let highlightedOnce = false;
  return (
    <div
      className="w-full border-[3px] border-[#F2CADB] rounded-3xl p-5 flex flex-col items-center justify-center gap-2"
      style={{ background: data.color || '#FFF5F8' }}
    >
      <div className="thai-big font-display font-bold text-5xl sm:text-6xl text-[#4A2535] tracking-wider flex items-center justify-center flex-wrap py-1">
        {data.highlightChar
          ? chars.map((ch, idx) => {
              const shouldHi = !highlightedOnce && ch === data.highlightChar;
              if (shouldHi) highlightedOnce = true;
              return shouldHi ? (
                <span
                  key={idx}
                  className="inline-block bg-[#FFE694] text-[#8F3500] border-b-[5px] border-[#E06D1F] rounded-xl px-1.5 mx-0.5 leading-snug"
                >
                  {ch}
                </span>
              ) : (
                <span key={idx}>{ch}</span>
              );
            })
          : data.word}
      </div>
      {data.sub && (
        <span className="thai-text text-xs sm:text-sm font-bold text-[#8B4D67] bg-white/80 px-3 py-1 rounded-full">
          {data.sub}
        </span>
      )}
    </div>
  );
};
