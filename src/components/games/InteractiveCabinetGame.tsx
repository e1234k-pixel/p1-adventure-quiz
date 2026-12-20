import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import type { AudioSettings } from '../../types';
import { playCorrect, playWrong, playFanfare, speakThai } from '../../audio/soundEngine';
import { Mascot } from '../Mascot';
import { ConfettiOverlay } from '../ConfettiOverlay';

const TASKS = [
  { item: 'ไขควง', emoji: '🪛', clue: 'ชั้นบน ข้างซ้าย', target: 1 },
  { item: 'ตะปู', emoji: '🔩', clue: 'ชั้นบน ตรงกลาง', target: 2 },
  { item: 'เลื่อย', emoji: '🪚', clue: 'ชั้นกลาง ตรงกลาง', target: 5 },
  { item: 'หม้อ', emoji: '🍲', clue: 'ชั้นกลาง ข้างขวา', target: 6 },
  { item: 'คีม', emoji: '🔧', clue: 'ชั้นล่าง ข้างซ้าย', target: 7 },
  { item: 'ค้อน', emoji: '🔨', clue: 'ชั้นล่าง ข้างขวา', target: 9 },
];

const ROWS = [
  { label: 'ชั้นบน', nums: [1, 2, 3] },
  { label: 'ชั้นกลาง', nums: [4, 5, 6] },
  { label: 'ชั้นล่าง', nums: [7, 8, 9] },
];

export const InteractiveCabinetGame: React.FC<{
  settings: AudioSettings;
  onComplete: () => void;
  onBack: () => void;
}> = ({ settings, onComplete, onBack }) => {
  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState<Record<number, string>>({});
  const [wrongNum, setWrongNum] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [msg, setMsg] = useState('');

  const cur = TASKS[step];

  const handleTap = (num: number) => {
    if (done) return;
    if (num === cur.target) {
      playCorrect(settings.sfxEnabled, step + 1);
      setPlaced((prev) => ({ ...prev, [num]: cur.emoji }));
      setWrongNum(null);
      if (step === TASKS.length - 1) {
        setDone(true);
        playFanfare(settings.sfxEnabled);
        setMsg('เย้! เก็บเครื่องมือเข้าลิ้นชักถูกหมดทุกช่องเลย!');
        speakThai('เก่งมากเลย เก็บเครื่องมือเข้าตู้ครบทุกชิ้นแล้วจ้า', settings);
        onComplete();
      } else {
        setMsg(`เก็บ ${cur.item} ที่ช่อง ${num} ถูกต้องจ้า!`);
        setTimeout(() => {
          setStep((s) => s + 1);
          setMsg('');
        }, 700);
      }
    } else {
      playWrong(settings.sfxEnabled);
      setWrongNum(num);
      setMsg(`ไม่ใช่ช่อง ${num} นะจ๊ะ ลองหา "${cur.clue}" ดูนะ!`);
      setTimeout(() => setWrongNum(null), 500);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 pb-10">
      <ConfettiOverlay active={done} seed={59} />
      <div className="card-storybook p-5 sm:p-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <span className="bg-[#FFF0BD] text-[#6A4700] font-display font-bold text-xs sm:text-sm px-3 py-1 rounded-full">
            แตะลิ้นชัก ({Math.min(step + 1, TASKS.length)}/{TASKS.length}) • M59 ใบงานที่ 4–5
          </span>
          {!done && (
            <button
              onClick={() => speakThai(`เก็บ${cur.item} ไว้ที่ ${cur.clue} นะจ๊ะ`, settings, true)}
              className="btn-candy bg-[#DDF4FF] border-2 border-[#78C7F2] shadow-[0_3px_0_#53A8DB] text-[#145577] rounded-2xl px-3 py-1.5 text-xs sm:text-sm font-bold flex items-center gap-1"
            >
              <Volume2 className="w-4 h-4" /> ฟังคำสั่ง
            </button>
          )}
        </div>

        <Mascot
          mood={done ? 'cheer' : wrongNum ? 'think' : 'happy'}
          size="sm"
          bubble={msg || `เก็บ ${cur.emoji} ${cur.item} ไว้ "${cur.clue}"`}
          className="mb-4"
        />

        <div className="max-w-md mx-auto bg-[#D9A066] border-4 border-[#8A5A2B] rounded-3xl p-4 space-y-3 shadow-inner">
          {ROWS.map((row) => (
            <div key={row.label} className="flex items-center gap-2.5">
              <span className="thai-text text-xs font-bold text-white bg-[#8A5A2B] px-2.5 py-2 rounded-xl w-16 text-center shrink-0">
                {row.label}
              </span>
              <div className="grid grid-cols-3 gap-2.5 flex-1">
                {row.nums.map((n) => {
                  const hasItem = placed[n];
                  const isWrong = wrongNum === n;
                  return (
                    <button
                      key={n}
                      onClick={() => handleTap(n)}
                      className={`btn-candy h-20 rounded-2xl border-[3px] flex flex-col items-center justify-center transition-all ${
                        hasItem
                          ? 'bg-[#DFF8E5] border-[#42B86E] shadow-[0_4px_0_#2C9353]'
                          : isWrong
                            ? 'bg-[#FFE5E2] border-[#E8665A] animate-wiggle-soft'
                            : 'bg-[#FFE8C8] hover:bg-[#FFF1DA] border-[#B27A43] shadow-[0_4px_0_#9E6630]'
                      }`}
                    >
                      {hasItem ? (
                        <span className="text-3xl">{hasItem}</span>
                      ) : (
                        <>
                          <span className="font-display font-bold text-2xl text-[#5D3816]">{n}</span>
                          <span className="w-7 h-1.5 rounded-full bg-[#A86F38] mt-1" />
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between max-w-md mx-auto text-xs font-bold text-[#8A5A2B] mt-2 px-1">
          <span>⬅️ ข้างซ้าย</span>
          <span>ตรงกลาง</span>
          <span>ข้างขวา ➡️</span>
        </div>

        {done && (
          <div className="mt-5 flex justify-center">
            <button
              onClick={onBack}
              className="btn-candy bg-[#5AB9EA] border-2 border-[#3495C9] shadow-[0_4px_0_#2478A6] text-white rounded-2xl px-7 py-3 font-display font-bold"
            >
              กลับหน้าด่าน
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
