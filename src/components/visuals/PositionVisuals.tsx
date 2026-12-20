import React from 'react';

const KID_AVATARS = ['🧒', '👧', '👦', '🧒🏻', '👧🏻', '👦🏻'];

export const PosRowVisual: React.FC<{
  data: { people: string[]; highlight?: string; highlightBetween?: string[] };
}> = ({ data }) => (
  <div className="w-full bg-[#FFF9E6] border-[3px] border-[#F4D88A] rounded-3xl p-4 sm:p-5">
    <div className="flex items-center justify-between text-xs font-bold text-[#8A6100] mb-3 px-1">
      <span>⬅️ ข้างซ้าย</span>
      <span>ข้างขวา ➡️</span>
    </div>
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-2.5">
      {data.people.map((name, i) => {
        const isHi = data.highlight === name || data.highlightBetween?.includes(name);
        return (
          <div
            key={name}
            className={`rounded-2xl border-[3px] py-2.5 px-1 flex flex-col items-center gap-1 transition-all ${
              isHi
                ? 'bg-[#FFE596] border-[#E0A11B] shadow-[0_4px_0_#C8890D] scale-105'
                : 'bg-white border-[#F0E2C2]'
            }`}
          >
            <span className="text-3xl sm:text-4xl">{KID_AVATARS[i % KID_AVATARS.length]}</span>
            <span className="thai-text text-xs sm:text-sm font-bold text-[#3B2A22]">{name}</span>
          </div>
        );
      })}
    </div>
  </div>
);

export const PosSeating3x3Visual: React.FC<{ data: { rows: string[][]; highlight?: string } }> = ({ data }) => (
  <div className="w-full bg-[#F5FBFF] border-[3px] border-[#BEE2F8] rounded-3xl p-4 sm:p-5">
    <div className="text-center mb-3">
      <span className="inline-block bg-[#6AD49B] text-white font-display font-bold text-xs sm:text-sm px-5 py-1 rounded-full shadow-sm">
        กระดานหน้าชั้น (ข้างหน้า ⬆️)
      </span>
    </div>
    <div className="grid gap-2 max-w-md mx-auto">
      {data.rows.map((row, ri) => (
        <div key={ri} className="grid grid-cols-3 gap-2">
          {row.map((name) => {
            const isHi = data.highlight === name;
            return (
              <div
                key={name}
                className={`rounded-2xl border-[3px] py-2.5 px-2 text-center ${
                  isHi
                    ? 'bg-[#FFE596] border-[#E0A11B] shadow-[0_3px_0_#C8890D]'
                    : 'bg-white border-[#D6EAFB]'
                }`}
              >
                <div className="text-2xl mb-0.5">{isHi ? '⭐' : '🪑'}</div>
                <div className="thai-text text-xs sm:text-sm font-bold text-[#3B2A22]">{name}</div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
    <div className="flex justify-between text-xs font-bold text-[#4A7D9B] mt-3 px-2">
      <span>⬅️ ซ้าย</span>
      <span>ข้างหลัง ⬇️</span>
      <span>ขวา ➡️</span>
    </div>
  </div>
);

export const PosCabinetVisual: React.FC<{ data: { labels: string[]; mode?: 'top-down' | 'bottom-up' } }> = ({
  data,
}) => {
  const nums = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
  return (
    <div className="w-full bg-[#FFF7EC] border-[3px] border-[#E8CAA0] rounded-3xl p-4 sm:p-5">
      <div className="max-w-sm mx-auto bg-[#D9A066] border-4 border-[#8A5A2B] rounded-2xl p-3 space-y-2.5 shadow-inner">
        {nums.map((row, ri) => (
          <div key={ri} className="flex items-center gap-2">
            <span className="thai-text text-[11px] sm:text-xs font-bold text-white bg-[#8A5A2B] px-2 py-1 rounded-lg w-16 text-center shrink-0">
              {data.labels[ri]}
            </span>
            <div className="grid grid-cols-3 gap-2 flex-1">
              {row.map((n) => (
                <div
                  key={n}
                  className="bg-[#FFE7C7] border-[3px] border-[#B27A43] rounded-xl h-12 sm:h-14 flex flex-col items-center justify-center shadow-[0_3px_0_#9E6630]"
                >
                  <span className="font-display font-bold text-lg sm:text-xl text-[#5D3816]">{n}</span>
                  <span className="w-5 h-1 rounded-full bg-[#A86F38] mt-0.5" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between max-w-sm mx-auto text-xs font-bold text-[#8A5A2B] mt-2 px-1">
        <span>⬅️ ข้างซ้าย</span>
        <span>ตรงกลาง</span>
        <span>ข้างขวา ➡️</span>
      </div>
    </div>
  );
};

export const PosMedalsVisual: React.FC<{ data: { items: { name: string; rank: number }[] } }> = ({ data }) => {
  const medal = (r: number) => (r === 1 ? '🥇' : r === 2 ? '🥈' : r === 3 ? '🥉' : '🎖️');
  const h = (r: number) => (r === 1 ? 'h-28 bg-[#FFD966]' : r === 2 ? 'h-20 bg-[#E0E7EE]' : 'h-16 bg-[#F2B894]');
  const sorted = [
    data.items.find((i) => i.rank === 2),
    data.items.find((i) => i.rank === 1),
    data.items.find((i) => i.rank === 3),
  ].filter(Boolean) as { name: string; rank: number }[];

  return (
    <div className="w-full bg-[#FFF9E6] border-[3px] border-[#F4D88A] rounded-3xl p-4 sm:p-5 flex items-end justify-center gap-4">
      {sorted.map((p) => (
        <div key={p.name} className="flex flex-col items-center w-24 sm:w-28">
          <span className="text-3xl mb-1">{medal(p.rank)}</span>
          <span className="thai-text font-bold text-sm sm:text-base text-[#3B2A22] mb-1.5">{p.name}</span>
          <div className={`w-full rounded-t-2xl border-[3px] border-[#3B2A22]/25 flex items-center justify-center font-display font-bold text-xl text-[#3B2A22] ${h(p.rank)}`}>
            ที่ {p.rank}
          </div>
        </div>
      ))}
    </div>
  );
};

export const PosStoreVisual: React.FC<{
  data: { floors: { floor: number; item: string; icon: string }[]; from?: number; to?: number };
}> = ({ data }) => (
  <div className="w-full bg-[#F5FBFF] border-[3px] border-[#BEE2F8] rounded-3xl p-4 sm:p-5">
    <div className="max-w-xs mx-auto bg-white border-4 border-[#6FA8DC] rounded-2xl overflow-hidden divide-y-2 divide-[#D7ECFC] shadow-sm">
      {data.floors.map((f) => {
        const mark = f.floor === data.from ? '🚩 เริ่ม' : f.floor === data.to ? '🎯 เป้าหมาย' : '';
        return (
          <div
            key={f.floor}
            className={`flex items-center justify-between px-3 py-2 ${
              f.floor === data.from ? 'bg-[#FFF3CC]' : f.floor === data.to ? 'bg-[#DFF8E5]' : ''
            }`}
          >
            <span className="bg-[#5AB9EA] text-white font-display font-bold text-xs px-2.5 py-1 rounded-full">
              ชั้น {f.floor}
            </span>
            <span className="thai-text font-bold text-sm text-[#2C4558] flex items-center gap-1.5">
              <span>{f.icon}</span> {f.item}
            </span>
            <span className="text-[11px] font-bold text-[#C96B00] min-w-[44px] text-right">{mark}</span>
          </div>
        );
      })}
    </div>
  </div>
);

export const PosSeatsGridVisual: React.FC<{ data: { rows: { name: string; seats: string[] }[] } }> = ({ data }) => (
  <div className="w-full bg-[#F5FBFF] border-[3px] border-[#BEE2F8] rounded-3xl p-4 sm:p-5 overflow-x-auto">
    <table className="w-full max-w-md mx-auto border-separate border-spacing-1.5 text-center">
      <thead>
        <tr>
          <th className="w-16" />
          {[1, 2, 3, 4].map((c) => (
            <th key={c} className="text-xs font-bold text-[#3C7696] pb-1">
              คนที่ {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((r) => (
          <tr key={r.name}>
            <td className="font-display font-bold text-xs sm:text-sm text-[#1D5575] bg-[#D9F2FF] rounded-xl px-2 py-2 whitespace-nowrap">
              {r.name}
            </td>
            {r.seats.map((s, idx) => (
              <td
                key={idx}
                className="bg-white border-2 border-[#CFE6F5] rounded-xl px-2 py-2.5 thai-text font-bold text-xs sm:text-sm text-[#3B2A22]"
              >
                {s}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const PosLanesVisual: React.FC<{
  data: { sport: 'running' | 'swim'; lanes: { lane: number; name: string; progress: number; rank: number; color: string }[] };
}> = ({ data }) => {
  const isSwim = data.sport === 'swim';
  return (
    <div
      className={`w-full rounded-3xl border-[3px] p-4 sm:p-5 space-y-2.5 ${
        isSwim ? 'bg-[#DDF5FF] border-[#78CCF2]' : 'bg-[#FFF0E0] border-[#F0B889]'
      }`}
    >
      <div className="flex justify-between text-xs font-bold opacity-80 px-1">
        <span>จุดเริ่มต้น</span>
        <span>🏁 เส้นชัย</span>
      </div>
      {data.lanes.map((ln) => (
        <div key={ln.lane} className="flex items-center gap-2">
          <span className="bg-white border-2 border-[#3B2A22]/20 font-display font-bold text-xs px-2 py-1 rounded-xl shrink-0 w-14 text-center">
            ลู่ {ln.lane}
          </span>
          <div className="flex-1 relative h-11 rounded-2xl bg-white/60 border-2 border-dashed border-[#3B2A22]/15 overflow-hidden">
            <div
              className="absolute inset-y-1 flex items-center justify-end pr-2 rounded-xl transition-all"
              style={{ left: '2px', width: `${ln.progress}%`, background: ln.color }}
            >
              <span className="bg-white/95 rounded-full px-2 py-0.5 text-xs font-bold text-[#3B2A22] shadow-sm flex items-center gap-1 whitespace-nowrap">
                <span>{isSwim ? '🏊' : '🏃'}</span>
                {ln.name}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const PosWinsVisual: React.FC<{
  data: {
    items?: { name: string; wins: number; color: string }[];
    medalTable?: { name: string; gold: number; silver: number; bronze: number; color: string }[];
  };
}> = ({ data }) => {
  if (data.medalTable) {
    return (
      <div className="w-full bg-[#FFFDF8] border-[3px] border-[#F0DEC0] rounded-3xl p-4 sm:p-5 overflow-x-auto">
        <table className="w-full max-w-md mx-auto text-center border-separate border-spacing-y-1.5">
          <thead>
            <tr className="text-xs sm:text-sm font-bold text-[#6B5346]">
              <th className="text-left pl-3">สี</th>
              <th>🥇 ทอง</th>
              <th>🥈 เงิน</th>
              <th>🥉 ทองแดง</th>
            </tr>
          </thead>
          <tbody>
            {data.medalTable.map((row) => (
              <tr key={row.name} className="bg-white shadow-sm">
                <td className="py-2 pl-3 rounded-l-2xl border-y-2 border-l-2 border-[#EFE0C4] text-left font-bold text-sm flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full inline-block border border-[#3B2A22]/25" style={{ background: row.color }} />
                  {row.name}
                </td>
                <td className="py-2 border-y-2 border-[#EFE0C4] font-display font-bold text-base">{row.gold}</td>
                <td className="py-2 border-y-2 border-[#EFE0C4] font-display font-bold text-base">{row.silver}</td>
                <td className="py-2 rounded-r-2xl border-y-2 border-r-2 border-[#EFE0C4] font-display font-bold text-base">{row.bronze}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FFFDF8] border-[3px] border-[#F0DEC0] rounded-3xl p-4 sm:p-5 space-y-2.5">
      {(data.items || []).map((it) => (
        <div key={it.name} className="flex items-center gap-3 bg-white border-2 border-[#F0E2C8] rounded-2xl px-3 py-2">
          <span
            className="w-4 h-4 rounded-full shrink-0"
            style={{ background: it.color }}
          />
          <span className="thai-text font-bold text-sm w-20 shrink-0">{it.name}</span>
          <div className="flex gap-1.5 flex-wrap flex-1">
            {it.wins === 0 ? (
              <span className="text-xs text-[#9E8B78] font-semibold">ยังไม่ชนะ (0 ครั้ง)</span>
            ) : (
              Array.from({ length: it.wins }, (_, i) => (
                <span key={i} className="text-lg" title="ชนะ 1 ครั้ง">
                  ⭐
                </span>
              ))
            )}
          </div>
          <span className="font-display font-bold text-xs text-[#6B5346] shrink-0">{it.wins} ครั้ง</span>
        </div>
      ))}
    </div>
  );
};
