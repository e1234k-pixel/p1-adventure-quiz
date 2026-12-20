import React from 'react';

interface ItemSpec {
  name: string;
  len: number;
  color: string;
  icon?: string;
}

function renderObjectBar(color: string, icon?: string, isVertical = false) {
  // Cute simplified cartoon object stripe rendered cleanly inside SVG bar
  if (icon === 'crayon' || icon === 'pen' || icon === 'marker' || icon === 'brush') {
    return (
      <div className={`w-full h-full flex ${isVertical ? 'flex-col' : 'flex-row'} items-center`}>
        <div
          className={`${isVertical ? 'w-3/4 h-5 rounded-t-full' : 'w-5 h-3/4 rounded-l-full'} border-2 border-[#4A3327]/25`}
          style={{ background: '#F7E7C8' }}
        />
        <div
          className="flex-1 w-full h-full border-2 border-[#4A3327]/30 rounded-md"
          style={{ background: color }}
        />
      </div>
    );
  }
  return (
    <div
      className="w-full h-full rounded-xl border-[3px] border-[#4A3327]/25 shadow-inner relative overflow-hidden"
      style={{ background: color }}
    >
      <div className="absolute inset-x-1 top-1 h-2 bg-white/35 rounded-full" />
    </div>
  );
}

const ICON_EMOJI: Record<string, string> = {
  ladle: '🥄',
  chopsticks: '🥢',
  spoon: '🥄',
  knife: '🔪',
  crayon: '🖍️',
  pen: '🖊️',
  straw: '🥤',
  spatula: '🍳',
  cup: '🥛',
  marker: 'Marker',
  sofa: '🛋️',
  bag: '🛍️',
  fan: '🌀',
  brush: '🖌️',
  scissors: '✂️',
  hammer: '🔨',
  watch: '⌚',
  umbrella: '☂️',
};

export const LengthCompareVisual: React.FC<{ data: { mode: 'horizontal' | 'vertical'; items: ItemSpec[] } }> = ({
  data,
}) => {
  const maxLen = Math.max(...data.items.map((i) => i.len), 10);

  if (data.mode === 'vertical') {
    return (
      <div className="w-full bg-[#F5FBFF] border-[3px] border-[#CBE9FA] rounded-3xl p-4 sm:p-5">
        <div className="flex items-end justify-around gap-3 sm:gap-5 h-52 sm:h-60 border-b-4 border-[#8D6E63]/50 pb-1 px-2">
          {data.items.map((item) => {
            const pct = Math.round((item.len / maxLen) * 86);
            return (
              <div key={item.name} className="flex flex-col items-center justify-end h-full flex-1 max-w-[92px]">
                <span className="text-xl sm:text-2xl mb-1">{ICON_EMOJI[item.icon || ''] && ICON_EMOJI[item.icon || ''] !== 'Marker' ? ICON_EMOJI[item.icon || ''] : '✨'}</span>
                <div className="w-10 sm:w-12 rounded-t-2xl transition-all" style={{ height: `${pct}%` }}>
                  {renderObjectBar(item.color, item.icon, true)}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-around gap-3 sm:gap-5 pt-2.5 px-2">
          {data.items.map((item) => (
            <span key={item.name} className="thai-text text-xs sm:text-sm font-bold text-[#3B2A22] text-center flex-1">
              {item.name}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#F5FBFF] border-[3px] border-[#CBE9FA] rounded-3xl p-4 sm:p-5 space-y-3">
      <div className="border-l-4 border-[#8D6E63]/50 pl-3 space-y-3.5">
        {data.items.map((item) => {
          const pct = Math.round((item.len / maxLen) * 88);
          return (
            <div key={item.name} className="flex flex-col gap-1">
              <span className="thai-text text-xs sm:text-sm font-bold text-[#3B2A22] flex items-center gap-1.5">
                {ICON_EMOJI[item.icon || ''] && ICON_EMOJI[item.icon || ''] !== 'Marker' ? ICON_EMOJI[item.icon || ''] : '🖍️'} {item.name}
              </span>
              <div className="h-8 sm:h-9 rounded-r-2xl" style={{ width: `${pct}%` }}>
                {renderObjectBar(item.color, item.icon, false)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const LengthUnitsVisual: React.FC<{
  data: { item: string; units: number; maxUnits: number; color: string; icon?: string };
}> = ({ data }) => {
  const cols = data.maxUnits || Math.max(data.units + 1, 6);
  return (
    <div className="w-full bg-[#FFFDF2] border-[3px] border-[#F3DF9B] rounded-3xl p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="thai-text font-bold text-sm sm:text-base text-[#5D4200]">
          {ICON_EMOJI[data.icon || ''] || '📏'} {data.item}
        </span>
        <span className="bg-[#FFE694] text-[#6A4700] text-xs font-bold px-3 py-1 rounded-full">
          1 กล่อง = 1 หน่วย
        </span>
      </div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {/* Object row */}
        <div
          className="h-10 sm:h-12 rounded-2xl border-[3px] border-[#4A3327]/30 flex items-center justify-center shadow-sm relative overflow-hidden"
          style={{ gridColumn: `1 / span ${data.units}`, background: data.color }}
        >
          <div className="absolute inset-x-2 top-1 h-2 bg-white/40 rounded-full" />
          <span className="text-xl drop-shadow">{ICON_EMOJI[data.icon || ''] || '🖌️'}</span>
        </div>
      </div>
      {/* Dashed vertical alignment & unit blocks */}
      <div className="grid gap-1.5 mt-2.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: cols }, (_, i) => {
          const under = i < data.units;
          return (
            <div
              key={i}
              className={`h-10 sm:h-11 rounded-xl border-2 flex items-center justify-center font-display font-bold text-sm sm:text-base ${
                under
                  ? 'bg-[#FFE694] border-[#E0A92D] text-[#5B3D00] shadow-[0_3px_0_#C8901D]'
                  : 'bg-[#F8F3E8] border-dashed border-[#DFD2BA] text-transparent'
              }`}
            >
              {under ? '□' : ''}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const LengthRulerVisual: React.FC<{
  data: { item: string; lengthCm: number; startCm?: number; color: string; icon?: string };
}> = ({ data }) => {
  const maxCm = 12;
  const start = data.startCm ?? 0;
  const leftPct = (start / maxCm) * 100;
  const widthPct = (data.lengthCm / maxCm) * 100;
  const svgW = 540;
  const padX = 22;
  const usableW = svgW - padX * 2;
  const pxPerCm = usableW / maxCm;

  return (
    <div className="w-full bg-[#F5FBFF] border-[3px] border-[#BEE2F8] rounded-3xl p-4 sm:p-5">
      <div className="flex items-center justify-between mb-2">
        <span className="thai-text font-bold text-sm sm:text-base text-[#1A5170]">
          {ICON_EMOJI[data.icon || ''] || '📏'} {data.item}
        </span>
        <span className="text-xs font-bold text-[#3B7FA3] bg-[#E1F3FE] px-2.5 py-1 rounded-full">
          หน่วย: เซนติเมตร (ซม.)
        </span>
      </div>
      {/* Object above ruler */}
      <div className="relative h-12 mx-[22px] mb-1">
        <div
          className="absolute bottom-1 h-9 rounded-2xl border-[3px] border-[#4A3327]/35 shadow-sm flex items-center justify-center overflow-hidden"
          style={{ left: `${leftPct}%`, width: `${widthPct}%`, background: data.color }}
        >
          <div className="absolute inset-x-2 top-1 h-2 bg-white/40 rounded-full" />
          <span className="text-lg">{ICON_EMOJI[data.icon || ''] || '🖍️'}</span>
        </div>
        {/* Alignment dotted line at end */}
        <div
          className="absolute bottom-0 h-12 border-r-[2.5px] border-dashed border-[#FF5E7E]"
          style={{ left: `${leftPct + widthPct}%` }}
        />
        <div
          className="absolute bottom-0 h-12 border-l-[2.5px] border-dashed border-[#FF5E7E]"
          style={{ left: `${leftPct}%` }}
        />
      </div>
      {/* Cute wooden SVG ruler */}
      <svg viewBox={`0 0 ${svgW} 68`} className="w-full h-auto block select-none">
        <rect x="4" y="4" width={svgW - 8} height="60" rx="14" fill="#FFE6A3" stroke="#C99736" strokeWidth="3.5" />
        <rect x="8" y="8" width={svgW - 16} height="10" rx="6" fill="#FFF3CC" opacity="0.7" />
        {Array.from({ length: maxCm * 2 + 1 }, (_, half) => {
          const cm = half / 2;
          const x = padX + cm * pxPerCm;
          const isWhole = half % 2 === 0;
          return (
            <g key={half}>
              <line
                x1={x}
                y1={4}
                x2={x}
                y2={isWhole ? 28 : 18}
                stroke={isWhole ? '#5D4200' : '#9B7527'}
                strokeWidth={isWhole ? 2.6 : 1.6}
                strokeLinecap="round"
              />
              {isWhole && (
                <text
                  x={x}
                  y={51}
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="700"
                  fill="#4E3500"
                  fontFamily="Mali, sans-serif"
                >
                  {cm}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const LengthBarsVisual: React.FC<{
  data: { unit: string; items: { name: string; value: number; color: string }[] };
}> = ({ data }) => {
  const maxVal = Math.max(...data.items.map((i) => i.value), 1);
  return (
    <div className="w-full bg-[#FFFDF8] border-[3px] border-[#EFE0C4] rounded-3xl p-4 sm:p-5 space-y-3">
      {data.items.map((it) => {
        const pct = Math.max(14, Math.round((it.value / maxVal) * 100));
        return (
          <div key={it.name} className="flex items-center gap-3">
            <span className="thai-text text-xs sm:text-sm font-bold text-[#4A3327] w-28 sm:w-32 text-right shrink-0">
              {it.name}
            </span>
            <div className="flex-1 bg-[#F5EFE2] rounded-2xl h-9 overflow-hidden p-1">
              <div
                className="h-full rounded-xl flex items-center justify-end pr-3 text-white font-display font-bold text-xs sm:text-sm shadow-sm transition-all"
                style={{ width: `${pct}%`, background: it.color }}
              >
                {it.value} {data.unit}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const LengthConvertVisual: React.FC<{ data: { label: string; cm: number } }> = ({ data }) => {
  const blocks = Math.min(Math.round(data.cm / 100), 8);
  return (
    <div className="w-full bg-[#F5FBFF] border-[3px] border-[#CBE9FA] rounded-3xl p-4 sm:p-5 flex flex-col items-center gap-3">
      <div className="font-display font-bold text-lg sm:text-xl text-[#155272]">
        {data.label} = <span className="text-[#E65100] text-2xl">{data.cm}</span> เซนติเมตร
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {Array.from({ length: blocks }, (_, i) => (
          <div
            key={i}
            className="bg-[#FFE694] border-2 border-[#E0A92D] rounded-2xl px-3 py-2 font-display font-bold text-xs sm:text-sm text-[#5B3D00] shadow-[0_3px_0_#C8901D]"
          >
            100 ซม.
          </div>
        ))}
      </div>
      <span className="text-xs sm:text-sm text-[#3B7FA3] font-bold">💡 100 ซม. = 1 เมตร</span>
    </div>
  );
};
