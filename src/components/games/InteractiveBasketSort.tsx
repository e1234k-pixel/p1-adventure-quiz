import React, { useState } from 'react';
import { Volume2, RotateCcw } from 'lucide-react';
import type { AudioSettings } from '../../types';
import { TRI_YANG_WORDS, type ThaiClass } from '../../data/prek09Thai';
import { playCorrect, playWrong, playFanfare, speakThai } from '../../audio/soundEngine';
import { Mascot } from '../Mascot';
import { ConfettiOverlay } from '../ConfettiOverlay';

const BASKETS: { cls: ThaiClass; title: string; count: string; bg: string; border: string; shadow: string; text: string; tip: string }[] = [
  {
    cls: 'high',
    title: 'อักษรสูง',
    count: '11 ตัว',
    bg: '#FFE5EE',
    border: '#F07DA6',
    shadow: '#D15984',
    text: '#821D43',
    tip: 'ผี ฝาก ถุง ข้าว สาร ให้ ฉัน',
  },
  {
    cls: 'mid',
    title: 'อักษรกลาง',
    count: '9 ตัว',
    bg: '#FFF4CC',
    border: '#E5B43B',
    shadow: '#C6951D',
    text: '#6A4700',
    tip: 'ไก่ จิก เด็ก ตาย บน ปาก โอ่ง',
  },
  {
    cls: 'low',
    title: 'อักษรต่ำ',
    count: '24 ตัว',
    bg: '#DDF4FF',
    border: '#66BDF0',
    shadow: '#429AD1',
    text: '#135175',
    tip: 'ตัวที่เหลือทั้งหมด!',
  },
];

export const InteractiveBasketSort: React.FC<{
  settings: AudioSettings;
  onComplete: () => void;
  onBack: () => void;
}> = ({ settings, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [sorted, setSorted] = useState<Record<ThaiClass, string[]>>({ high: [], mid: [], low: [] });
  const [msg, setMsg] = useState('');
  const [isWrong, setIsWrong] = useState(false);
  const [done, setDone] = useState(false);

  const cur = TRI_YANG_WORDS[idx];

  const dropInto = (cls: ThaiClass) => {
    if (done) return;
    if (cls === cur.cls) {
      playCorrect(settings.sfxEnabled, idx + 1);
      setSorted((prev) => ({ ...prev, [cls]: [...prev[cls], cur.word] }));
      setIsWrong(false);
      if (idx === TRI_YANG_WORDS.length - 1) {
        setDone(true);
        playFanfare(settings.sfxEnabled);
        setMsg('สุดยอดเซียนไตรยางศ์! จัดครบทั้ง 15 คำเลย!');
        speakThai('เก่งมากเลยจ้า จัดคำศัพท์ใส่ตะกร้าอักษร 3 หมู่ครบทั้งหมดแล้ว', settings);
        onComplete();
      } else {
        setMsg(`เก่งมาก! "${cur.word}" พยัญชนะต้น "${cur.init}" อยู่ตะกร้า${BASKETS.find((b) => b.cls === cls)?.title}`);
        setIdx((i) => i + 1);
      }
    } else {
      playWrong(settings.sfxEnabled);
      setIsWrong(true);
      setMsg(`เอ๊ะ! ดูพยัญชนะต้น "${cur.init}" ในคำว่า "${cur.word}" อีกทีนะจ๊ะ`);
      speakThai(`ลองดูพยัญชนะต้นของคำว่า ${cur.word} อีกทีนะจ๊ะ`, settings);
      setTimeout(() => setIsWrong(false), 600);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 pb-10">
      <ConfettiOverlay active={done} seed={99} />
      <div className="card-storybook p-5 sm:p-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <span className="bg-[#FFD9E6] text-[#781C3E] font-display font-bold text-xs sm:text-sm px-3 py-1 rounded-full">
            คำที่ {Math.min(idx + 1, TRI_YANG_WORDS.length)} / {TRI_YANG_WORDS.length} • Pre-K09 หน้า 8
          </span>
          {!done && (
            <button
              onClick={() => speakThai(cur.word, settings, true)}
              className="btn-candy bg-[#DDF4FF] border-2 border-[#78C7F2] shadow-[0_3px_0_#53A8DB] text-[#145577] rounded-2xl px-3 py-1.5 text-xs sm:text-sm font-bold flex items-center gap-1"
            >
              <Volume2 className="w-4 h-4" /> ฟังคำนี้
            </button>
          )}
        </div>

        <Mascot
          mood={done ? 'cheer' : isWrong ? 'think' : 'happy'}
          size="sm"
          bubble={msg || 'แตะเลือกตะกร้าให้ตรงกับพยัญชนะต้นของคำนี้นะจ๊ะ!'}
          className="mb-4"
        />

        {!done && (
          <div className={`flex justify-center mb-5 ${isWrong ? 'animate-wiggle-soft' : ''}`}>
            <div className="bg-white border-4 border-[#F0D3AE] shadow-[0_7px_0_#E3BF91] rounded-[32px] px-10 py-5 text-center">
              <span className="thai-big font-display font-bold text-5xl sm:text-6xl text-[#3B2A22]">
                {cur.word}
              </span>
              <div className="text-xs font-bold text-[#8A6B52] mt-1">
                พยัญชนะต้นคือ <span className="bg-[#FFE694] px-2 py-0.5 rounded-lg text-[#6A4700]">{cur.init}</span>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          {BASKETS.map((b) => (
            <button
              key={b.cls}
              disabled={done}
              onClick={() => dropInto(b.cls)}
              className="btn-candy rounded-3xl border-[3px] p-4 flex flex-col items-center gap-2 text-center"
              style={{
                background: b.bg,
                borderColor: b.border,
                boxShadow: `0 6px 0 ${b.shadow}`,
                color: b.text,
              }}
            >
              <span className="text-3xl">🧺</span>
              <div className="font-display font-bold text-xl">{b.title}</div>
              <span className="text-xs font-bold bg-white/80 px-2.5 py-0.5 rounded-full">{b.tip}</span>
              <div className="flex flex-wrap justify-center gap-1 mt-1 min-h-[28px]">
                {sorted[b.cls].map((w) => (
                  <span key={w} className="bg-white/95 text-[#3B2A22] text-xs font-bold px-2 py-0.5 rounded-lg shadow-sm">
                    {w}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        {done && (
          <div className="flex justify-center gap-3 mt-4">
            <button
              onClick={() => {
                setIdx(0);
                setSorted({ high: [], mid: [], low: [] });
                setMsg('');
                setDone(false);
              }}
              className="btn-candy bg-[#FFE694] border-2 border-[#E0A11B] shadow-[0_4px_0_#C8890D] text-[#5D3C00] rounded-2xl px-6 py-3 font-display font-bold flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> เล่นอีกครั้ง
            </button>
            <button
              onClick={onBack}
              className="btn-candy bg-[#D14576] border-2 border-[#A82E59] shadow-[0_4px_0_#851D41] text-white rounded-2xl px-6 py-3 font-display font-bold"
            >
              กลับหน้าด่าน
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
