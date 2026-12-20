import React from 'react';

export const NumBlocksVisual: React.FC<{ data: { tens: number; ones: number; item?: 'stick' | 'cube' } }> = ({
  data,
}) => {
  return (
    <div className="w-full bg-[#F1FDF5] border-[3px] border-[#A7E6BE] rounded-3xl p-4 sm:p-5 flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-end justify-center gap-4">
        {/* Tens bundles */}
        {data.tens > 0 && (
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex flex-wrap justify-center gap-2">
              {Array.from({ length: data.tens }, (_, t) => (
                <div
                  key={t}
                  className="bg-[#FFD166] border-2 border-[#D4971A] rounded-xl px-2 py-1.5 shadow-[0_3px_0_#BD830E] flex flex-col items-center"
                >
                  <div className="flex gap-[2px] h-10 items-end">
                    {Array.from({ length: 5 }, (_, j) => (
                      <span key={j} className="w-1.5 h-full bg-[#FF8F40] rounded-full border border-[#8D4E1A]/30" />
                    ))}
                  </div>
                  <span className="font-display font-bold text-[11px] text-[#664100] mt-0.5">10</span>
                </div>
              ))}
            </div>
            <span className="text-xs font-bold text-[#1F7040] bg-[#D7F7E3] px-2.5 py-0.5 rounded-full">
              มัดละสิบ × {data.tens} มัด
            </span>
          </div>
        )}

        {/* Ones singles */}
        {data.ones > 0 && (
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex flex-wrap justify-center gap-1.5 max-w-[140px]">
              {Array.from({ length: data.ones }, (_, o) => (
                <div
                  key={o}
                  className="w-6 h-6 bg-[#5AB9EA] border-2 border-[#2E86B5] rounded-lg shadow-[0_2px_0_#1E6C96]"
                />
              ))}
            </div>
            <span className="text-xs font-bold text-[#1A587A] bg-[#DDF4FF] px-2.5 py-0.5 rounded-full">
              หน่วย × {data.ones}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export const NumPlaceVisual: React.FC<{ data: { num: number; highlight?: 'tens' | 'ones' } }> = ({ data }) => {
  const tens = Math.floor(data.num / 10);
  const ones = data.num % 10;
  return (
    <div className="w-full bg-[#FFFDF8] border-[3px] border-[#F0DEC0] rounded-3xl p-4 sm:p-5 flex justify-center">
      <div className="flex items-stretch gap-3">
        <div
          className={`rounded-2xl border-[3px] px-6 py-3 flex flex-col items-center ${
            data.highlight === 'tens'
              ? 'bg-[#FFE694] border-[#E0A11B] shadow-[0_4px_0_#C8890D]'
              : 'bg-[#F5FBFF] border-[#C9E6F8]'
          }`}
        >
          <span className="text-xs font-bold text-[#6B5346]">หลักสิบ</span>
          <span className="font-display font-bold text-4xl sm:text-5xl text-[#3B2A22] mt-1">{tens}</span>
        </div>
        <div
          className={`rounded-2xl border-[3px] px-6 py-3 flex flex-col items-center ${
            data.highlight === 'ones'
              ? 'bg-[#FFE694] border-[#E0A11B] shadow-[0_4px_0_#C8890D]'
              : 'bg-[#FFF3F6] border-[#F5C6D4]'
          }`}
        >
          <span className="text-xs font-bold text-[#6B5346]">หลักหน่วย</span>
          <span className="font-display font-bold text-4xl sm:text-5xl text-[#3B2A22] mt-1">{ones}</span>
        </div>
      </div>
    </div>
  );
};

export const NumExpandVisual: React.FC<{ data: { num: number } }> = ({ data }) => (
  <div className="w-full bg-[#F1FDF5] border-[3px] border-[#A7E6BE] rounded-3xl p-5 flex items-center justify-center gap-3 flex-wrap">
    <span className="font-display font-bold text-4xl text-[#1A5C35] bg-white border-[3px] border-[#84D8A2] px-6 py-2 rounded-2xl shadow-sm">
      {data.num}
    </span>
    <span className="font-display font-bold text-3xl text-[#2F855A]">=</span>
    <span className="font-display font-bold text-3xl text-[#C98A00] bg-[#FFF4CC] border-[3px] border-dashed border-[#E5B74B] px-5 py-2 rounded-2xl">
      ?
    </span>
    <span className="font-display font-bold text-3xl text-[#2F855A]">+</span>
    <span className="font-display font-bold text-3xl text-[#C98A00] bg-[#FFF4CC] border-[3px] border-dashed border-[#E5B74B] px-5 py-2 rounded-2xl">
      ?
    </span>
  </div>
);

export const NumCompareVisual: React.FC<{ data: { left: number; right: number } }> = ({ data }) => (
  <div className="w-full bg-[#FFF9E6] border-[3px] border-[#F4D88A] rounded-3xl p-5 flex items-center justify-center gap-4">
    <div className="font-display font-bold text-4xl sm:text-5xl text-[#2C4A5E] bg-white border-[3px] border-[#B6D9EE] rounded-2xl px-6 py-3 shadow-sm">
      {data.left}
    </div>
    <div className="w-16 h-16 rounded-full bg-[#FFE694] border-[3px] border-dashed border-[#D99B16] flex items-center justify-center font-display font-bold text-3xl text-[#9C6900]">
      ?
    </div>
    <div className="font-display font-bold text-4xl sm:text-5xl text-[#6A2B45] bg-white border-[3px] border-[#F2BFD0] rounded-2xl px-6 py-3 shadow-sm">
      {data.right}
    </div>
  </div>
);

export const NumOrderVisual: React.FC<{ data: { nums: number[]; dir: 'asc' | 'desc' } }> = ({ data }) => (
  <div className="w-full bg-[#F5FBFF] border-[3px] border-[#BEE2F8] rounded-3xl p-4 sm:p-5 flex flex-col items-center gap-3">
    <span className="bg-[#5AB9EA] text-white font-display font-bold text-xs sm:text-sm px-4 py-1 rounded-full">
      {data.dir === 'asc' ? 'เรียงจาก น้อย ➜ มาก' : 'เรียงจาก มาก ➜ น้อย'}
    </span>
    <div className="flex flex-wrap justify-center gap-3">
      {data.nums.map((n, i) => (
        <span
          key={i}
          className="font-display font-bold text-3xl text-[#1A5272] bg-white border-[3px] border-[#9AD2F0] rounded-2xl px-5 py-2.5 shadow-[0_4px_0_#7AC0E6]"
        >
          {n}
        </span>
      ))}
    </div>
  </div>
);

export const NumSequenceVisual: React.FC<{ data: { items: (number | null)[]; rule?: string } }> = ({ data }) => (
  <div className="w-full bg-[#F2EAFF] border-[3px] border-[#C9B1F8] rounded-3xl p-4 sm:p-5">
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      {data.items.map((val, i) => (
        <React.Fragment key={i}>
          {val !== null ? (
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border-[3px] border-[#B494F0] shadow-[0_4px_0_#9470DD] flex items-center justify-center font-display font-bold text-2xl sm:text-3xl text-[#3F237A]">
              {val}
            </div>
          ) : (
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FFF4CC] border-[3px] border-dashed border-[#E0A11B] flex items-center justify-center font-display font-bold text-3xl text-[#B87D00] animate-pulse">
              ?
            </div>
          )}
          {i < data.items.length - 1 && (
            <span className="font-bold text-xl text-[#8C6CD1]">➜</span>
          )}
        </React.Fragment>
      ))}
    </div>
  </div>
);

export const NumChartSliceVisual: React.FC<{ data: { grid: (number | null)[][] } }> = ({ data }) => (
  <div className="w-full bg-[#F1FDF5] border-[3px] border-[#A7E6BE] rounded-3xl p-4 sm:p-5 flex justify-center">
    <div className="inline-grid gap-2">
      {data.grid.map((row, ri) => (
        <div key={ri} className="flex gap-2">
          {row.map((val, ci) =>
            val !== null ? (
              <div
                key={ci}
                className="w-14 h-14 sm:w-16 sm:h-16 bg-white border-[3px] border-[#8BD9A6] rounded-2xl flex items-center justify-center font-display font-bold text-xl sm:text-2xl text-[#1A5A34]"
              >
                {val}
              </div>
            ) : (
              <div
                key={ci}
                className="w-14 h-14 sm:w-16 sm:h-16 bg-[#FFE694] border-[3px] border-dashed border-[#D99B16] rounded-2xl flex items-center justify-center font-display font-bold text-2xl text-[#9C6900] animate-pulse"
              >
                ?
              </div>
            )
          )}
        </div>
      ))}
    </div>
  </div>
);
