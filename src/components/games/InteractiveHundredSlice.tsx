import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { AudioSettings } from '../../types';
import { playCorrect, playWrong, playFanfare, speakThai } from '../../audio/soundEngine';
import { Mascot } from '../Mascot';
import { ConfettiOverlay } from '../ConfettiOverlay';

const PUZZLES = [
  {
    title: 'ตารางร้อยชุดที่ 1 (ใบงานที่ 46)',
    grid: [
      [21, 22, 23],
      [31, 32, 33],
      [41, 42, 43],
    ],
    hidden: [21, 32, 43],
  },
  {
    title: 'ตารางร้อยชุดที่ 2 (ใบงานที่ 46)',
    grid: [
      [71, 72, 73],
      [81, 82, 83],
      [91, 92, 93],
    ],
    hidden: [72, 81, 93],
  },
  {
    title: 'ตารางร้อยชุดที่ 3 (ใบงานที่ 47)',
    grid: [
      [66, 67, 68],
      [76, 77, 78],
      [86, 87, 88],
    ],
    hidden: [67, 76, 78, 87],
  },
];

export const InteractiveHundredSlice: React.FC<{
  settings: AudioSettings;
  onComplete: () => void;
  onBack: () => void;
}> = ({ settings, onComplete, onBack }) => {
  const [pIdx, setPIdx] = useState(0);
  const [filled, setFilled] = useState<number[]>([]);
  const [selectedCell, setSelectedCell] = useState<number | null>(PUZZLES[0].hidden[0]);
  const [msg, setMsg] = useState('');
  const [done, setDone] = useState(false);

  const cur = PUZZLES[pIdx];
  const remaining = cur.hidden.filter((h) => !filled.includes(h));
  const options = [...cur.hidden].sort((a, b) => (a % 7) - (b % 7));

  const pickNumber = (n: number) => {
    if (selectedCell === null || done) return;
    if (n === selectedCell) {
      playCorrect(settings.sfxEnabled, filled.length + 1);
      const nextFilled = [...filled, n];
      setFilled(nextFilled);
      const left = cur.hidden.filter((h) => !nextFilled.includes(h));
      if (left.length === 0) {
        if (pIdx === PUZZLES.length - 1) {
          setDone(true);
          setSelectedCell(null);
          playFanfare(settings.sfxEnabled);
          setMsg('ยอดเยี่ยม! ไขปริศนาตารางร้อยได้ครบหมดแล้ว!');
          speakThai('เก่งมากเลยจ้า เติมตารางร้อยครบทุกช่องแล้ว', settings);
          onComplete();
        } else {
          setMsg('เก่งมากจ้า! ไปด่านต่อไปกันเลย');
          setTimeout(() => {
            const np = pIdx + 1;
            setPIdx(np);
            setFilled([]);
            setSelectedCell(PUZZLES[np].hidden[0]);
            setMsg('');
          }, 950);
        }
      } else {
        setSelectedCell(left[0]);
        setMsg(`ใช่เลย! ช่อง ${n} ถูกต้องจ้า`);
      }
    } else {
      playWrong(settings.sfxEnabled);
      setMsg('ลองดูแถวแนวนอน (+1) และแนวตั้ง (+10) อีกครั้งนะจ๊ะ');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 pb-10">
      <ConfettiOverlay active={done} seed={60} />
      <div className="card-storybook p-5 sm:p-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <span className="bg-[#D4F7DF] text-[#145430] font-display font-bold text-xs sm:text-sm px-3 py-1 rounded-full">
            {cur.title} ({pIdx + 1}/{PUZZLES.length})
          </span>
          <span className="text-xs font-bold text-[#239452]">ลง = +10 • ขวา = +1</span>
        </div>

        <Mascot
          mood={done ? 'cheer' : 'happy'}
          size="sm"
          bubble={msg || 'แตะช่องสีเหลือง (?) แล้วเลือกตัวเลขด้านล่างไปเติมเลย!'}
          className="mb-4"
        />

        <div className="flex justify-center mb-5">
          <div className="bg-[#E9F9EE] border-[3px] border-[#9BE0B3] rounded-3xl p-4 inline-grid gap-2.5">
            {cur.grid.map((row, ri) => (
              <div key={ri} className="flex gap-2.5">
                {row.map((val) => {
                  const isHidden = cur.hidden.includes(val) && !filled.includes(val);
                  const isSelected = selectedCell === val && isHidden;
                  const wasFilled = filled.includes(val);
                  return (
                    <button
                      key={val}
                      onClick={() => isHidden && setSelectedCell(val)}
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-[3px] font-display font-bold text-2xl sm:text-3xl transition-all ${
                        wasFilled
                          ? 'bg-[#DFF8E5] border-[#36B368] text-[#165E33] shadow-[0_4px_0_#268D4F]'
                          : isSelected
                            ? 'bg-[#FFE694] border-[#D9910E] text-[#8A5400] shadow-[0_4px_0_#B87606] scale-105 animate-pulse'
                            : isHidden
                              ? 'bg-[#FFF7D9] border-dashed border-[#E0A92D] text-[#B87D00]'
                              : 'bg-white border-[#B9E5C8] text-[#1E5634]'
                      }`}
                    >
                      {isHidden ? '?' : val}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {!done && (
          <div className="flex flex-wrap justify-center gap-3 mb-4">
            {options.map((opt) => {
              const used = !remaining.includes(opt);
              return (
                <button
                  key={opt}
                  disabled={used}
                  onClick={() => pickNumber(opt)}
                  className={`btn-candy w-20 h-16 rounded-2xl border-[3px] font-display font-bold text-2xl ${
                    used
                      ? 'bg-[#F3EFEA] border-[#D8CFC3] text-[#B0A393] opacity-45'
                      : 'bg-white border-[#7ED09B] shadow-[0_5px_0_#4EB372] text-[#165E33]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex justify-center gap-3">
          {done && (
            <>
              <button
                onClick={() => {
                  setPIdx(0);
                  setFilled([]);
                  setSelectedCell(PUZZLES[0].hidden[0]);
                  setMsg('');
                  setDone(false);
                }}
                className="btn-candy bg-[#FFE694] border-2 border-[#E0A11B] shadow-[0_4px_0_#C8890D] text-[#5D3C00] rounded-2xl px-6 py-3 font-display font-bold flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" /> เล่นใหม่
              </button>
              <button
                onClick={onBack}
                className="btn-candy bg-[#239452] border-2 border-[#18703C] shadow-[0_4px_0_#11522B] text-white rounded-2xl px-6 py-3 font-display font-bold"
              >
                กลับหน้าด่าน
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
