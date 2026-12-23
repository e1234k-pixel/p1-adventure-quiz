import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { AudioSettings } from '../../types';
import { playCorrect, playWrong, playFanfare, speakThai } from '../../audio/soundEngine';
import { Mascot } from '../Mascot';
import { ConfettiOverlay } from '../ConfettiOverlay';

const EXPERIMENTS: { name: string; emoji: string; answer: 'float' | 'sink'; reason: string }[] = [
  { name: 'แผ่นโฟม', emoji: '⬜', answer: 'float', reason: 'แผ่นโฟมเบาและมีอากาศข้างใน จึงลอยน้ำได้จ้า!' },
  { name: 'ช้อนสเตนเลส', emoji: '🥄', answer: 'sink', reason: 'ช้อนโลหะหนักและแน่น จึงจมลงก้นถังจ้า!' },
  { name: 'ลูกบอลพลาสติก', emoji: '🏐', answer: 'float', reason: 'ลูกบอลกลวงมีอากาศข้างใน จึงลอยน้ำได้จ้า!' },
  { name: 'ก้อนหิน', emoji: '🪨', answer: 'sink', reason: 'ก้อนหินหนักมาก จึงจมน้ำทันทีเลย!' },
  { name: 'ฟองน้ำ', emoji: '🧽', answer: 'float', reason: 'ฟองน้ำมีรูพรุนและอากาศข้างใน จึงลอยน้ำจ้า!' },
  { name: 'เหรียญโลหะ', emoji: '🪙', answer: 'sink', reason: 'เหรียญทำจากโลหะ จึงจมลงก้นน้ำจ้า!' },
];

export const InteractiveSinkFloat: React.FC<{
  settings: AudioSettings;
  onComplete: () => void;
  onBack: () => void;
}> = ({ settings, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [dropped, setDropped] = useState<'float' | 'sink' | null>(null);
  const [msg, setMsg] = useState('');
  const [wasRight, setWasRight] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);

  const cur = EXPERIMENTS[idx];

  const predict = (guess: 'float' | 'sink') => {
    if (dropped || done) return;
    setDropped(cur.answer);
    const right = guess === cur.answer;
    setWasRight(right);
    if (right) {
      playCorrect(settings.sfxEnabled, idx + 1);
      setMsg(`พยากรณ์แม่นมาก! ${cur.reason}`);
    } else {
      playWrong(settings.sfxEnabled);
      setMsg(`ว้าว ได้เรียนรู้ใหม่แล้ว! ${cur.reason}`);
    }
    window.setTimeout(() => {
      if (idx === EXPERIMENTS.length - 1) {
        setDone(true);
        playFanfare(settings.sfxEnabled);
        speakThai('เก่งมากเลยจ้า ทดลองจมหรือลอยครบทั้ง 6 อย่างแล้ว', settings);
        onComplete();
      } else {
        setIdx((i) => i + 1);
        setDropped(null);
        setWasRight(null);
        setMsg('');
      }
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 pb-10">
      <ConfettiOverlay active={done} seed={101} />
      <div className="card-storybook p-5 sm:p-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <span className="bg-[#DCF7EE] text-[#175E34] font-display font-bold text-xs sm:text-sm px-3 py-1 rounded-full">
            การทดลองที่ {Math.min(idx + 1, EXPERIMENTS.length)} / {EXPERIMENTS.length} • วิทย์ ป.1 เล่ม 1
          </span>
          <span className="text-xs font-bold text-[#1E7C5C]">ทักษะการพยากรณ์ & สังเกต</span>
        </div>

        <Mascot
          mood={done || wasRight ? 'cheer' : wasRight === false ? 'think' : 'happy'}
          size="sm"
          bubble={msg || `ทายซิ! ถ้าใส่ "${cur.name}" ลงในถังน้ำ จะจมหรือลอย?`}
          className="mb-4"
        />

        {/* Animated Water Tank */}
        <div className="flex justify-center mb-5">
          <div className="relative w-72 h-48 bg-white border-[5px] border-[#5BB4DE] rounded-b-[32px] rounded-t-xl overflow-hidden shadow-inner">
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-[#9FE0FB]/80 to-[#399CD0]/90" />
            <div className="absolute inset-x-0 top-16 h-2.5 bg-white/55" />
            {!done && (
              <div
                className={`absolute left-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-700 ${
                  dropped === 'float'
                    ? 'top-10'
                    : dropped === 'sink'
                      ? 'bottom-3'
                      : 'top-2 animate-float-slow'
                }`}
              >
                <span className="text-5xl drop-shadow">{cur.emoji}</span>
                <span className="font-display font-bold text-xs bg-white/95 text-[#155272] px-2.5 py-0.5 rounded-full shadow-sm mt-0.5">
                  {cur.name}
                </span>
              </div>
            )}
            {done && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display font-bold text-2xl text-white drop-shadow">🎉 สำเร็จครบ 6 อย่าง!</span>
              </div>
            )}
          </div>
        </div>

        {!done ? (
          <div className="grid grid-cols-2 gap-3.5 max-w-md mx-auto">
            <button
              disabled={dropped !== null}
              onClick={() => predict('float')}
              className="btn-candy bg-[#DDF6FF] hover:bg-[#CBEFFF] border-[3px] border-[#5AB9EA] shadow-[0_5px_0_#3494C7] text-[#124F70] rounded-3xl py-4 font-display font-bold text-xl flex flex-col items-center gap-1"
            >
              <span className="text-3xl">⬆️</span> ลอยน้ำ
            </button>
            <button
              disabled={dropped !== null}
              onClick={() => predict('sink')}
              className="btn-candy bg-[#FFF0D9] hover:bg-[#FFE4BD] border-[3px] border-[#E8A543] shadow-[0_5px_0_#C78322] text-[#664000] rounded-3xl py-4 font-display font-bold text-xl flex flex-col items-center gap-1"
            >
              <span className="text-3xl">⬇️</span> จมน้ำ
            </button>
          </div>
        ) : (
          <div className="flex justify-center gap-3">
            <button
              onClick={() => {
                setIdx(0);
                setDropped(null);
                setWasRight(null);
                setMsg('');
                setDone(false);
              }}
              className="btn-candy bg-[#FFE694] border-2 border-[#E0A11B] shadow-[0_4px_0_#C8890D] text-[#5D3C00] rounded-2xl px-6 py-3 font-display font-bold flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> ทดลองใหม่
            </button>
            <button
              onClick={onBack}
              className="btn-candy bg-[#239452] border-2 border-[#18703C] shadow-[0_4px_0_#11522B] text-white rounded-2xl px-6 py-3 font-display font-bold"
            >
              กลับหน้าด่าน
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
