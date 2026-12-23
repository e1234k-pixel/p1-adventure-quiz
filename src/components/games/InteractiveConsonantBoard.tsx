import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import type { AudioSettings } from '../../types';
import { THAI_44_CONSONANTS, type ThaiClass, type ThaiConsonantInfo } from '../../data/prek09Thai';
import { playPop, speakThai } from '../../audio/soundEngine';

const CLS_STYLE: Record<ThaiClass, { label: string; bg: string; border: string; text: string; pill: string }> = {
  high: { label: 'อักษรสูง (11)', bg: '#FFE5EE', border: '#F07DA6', text: '#821D43', pill: '#F59BB9' },
  mid: { label: 'อักษรกลาง (9)', bg: '#FFF4CC', border: '#E5B43B', text: '#6A4700', pill: '#F5CE62' },
  low: { label: 'อักษรต่ำ (24)', bg: '#DDF4FF', border: '#66BDF0', text: '#135175', pill: '#8ED0F6' },
};

export const InteractiveConsonantBoard: React.FC<{
  settings: AudioSettings;
  onBack?: () => void;
  onComplete?: () => void;
}> = ({ settings, onBack, onComplete }) => {
  const [filter, setFilter] = useState<'all' | ThaiClass>('all');
  const [selected, setSelected] = useState<ThaiConsonantInfo | null>(THAI_44_CONSONANTS[0]);
  const [tapped, setTapped] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const GOAL = 5;
  const list = filter === 'all' ? THAI_44_CONSONANTS : THAI_44_CONSONANTS.filter((c) => c.cls === filter);

  const handleTap = (c: ThaiConsonantInfo) => {
    setSelected(c);
    playPop(settings.sfxEnabled);
    speakThai(
      `${c.name} เป็น${CLS_STYLE[c.cls].label.split(' ')[0]}`,
      settings,
      true
    );
    if (onComplete && !tapped.includes(c.ch)) {
      const next = [...tapped, c.ch];
      setTapped(next);
      if (!completed && next.length >= GOAL) {
        setCompleted(true);
        onComplete();
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 pb-10">
      <div className="card-storybook p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#781C3E]">
              🔊 กระดานพยัญชนะไทย 44 ตัว
            </h2>
            <p className="thai-text text-xs sm:text-sm text-[#6B5346]">
              แตะตัวไหนก็ได้เพื่อฟังเสียง และดูว่าอยู่อักษรหมู่ไหน! (จาก Pre-K09)
            </p>
            {onComplete && (
              <div className="mt-1.5 inline-flex items-center gap-2 bg-[#FFF4CC] border-2 border-[#F0C858] text-[#6A4700] text-xs font-bold px-3 py-1 rounded-full">
                {completed
                  ? `🎉 เก่งมาก! สำรวจครบ ${GOAL} ตัวแล้ว (+2 ⭐)`
                  : `🎯 ภารกิจ: แตะฟังเสียงพยัญชนะ ${tapped.length} / ${GOAL} ตัว`}
              </div>
            )}
          </div>
          {onBack && (
            <button
              onClick={onBack}
              className="btn-candy bg-[#F3EFEA] border-2 border-[#D6CBBF] shadow-[0_3px_0_#C0B2A2] text-[#6B5346] rounded-2xl px-4 py-2 font-bold text-sm"
            >
              กลับ
            </button>
          )}
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={() => setFilter('all')}
            className={`btn-candy rounded-2xl px-4 py-2 font-bold text-xs sm:text-sm border-2 ${
              filter === 'all'
                ? 'bg-[#3B2A22] border-[#3B2A22] text-white'
                : 'bg-white border-[#E5D6BE] text-[#4A3327]'
            }`}
          >
            ทั้งหมด (44)
          </button>
          {(['high', 'mid', 'low'] as ThaiClass[]).map((k) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              className="btn-candy rounded-2xl px-4 py-2 font-bold text-xs sm:text-sm border-2"
              style={{
                background: filter === k ? CLS_STYLE[k].border : CLS_STYLE[k].bg,
                borderColor: CLS_STYLE[k].border,
                color: filter === k ? '#FFFFFF' : CLS_STYLE[k].text,
              }}
            >
              {CLS_STYLE[k].label}
            </button>
          ))}
        </div>

        {/* Selected banner */}
        {selected && (
          <div
            className="rounded-3xl border-[3px] p-4 mb-4 flex items-center justify-between gap-4 flex-wrap"
            style={{
              background: CLS_STYLE[selected.cls].bg,
              borderColor: CLS_STYLE[selected.cls].border,
              color: CLS_STYLE[selected.cls].text,
            }}
          >
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-white rounded-2xl border-[3px] border-current/20 flex items-center justify-center font-display font-bold text-5xl shadow-sm">
                {selected.ch}
              </div>
              <div>
                <div className="font-display font-bold text-2xl">{selected.name}</div>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  <span className="text-xs font-bold bg-white/85 px-2.5 py-0.5 rounded-full">
                    {CLS_STYLE[selected.cls].label.split(' ')[0]}
                  </span>
                  {selected.isObsolete && (
                    <span className="text-xs font-bold bg-[#FFF3CD] text-[#7A5200] px-2.5 py-0.5 rounded-full">
                      ปัจจุบันเลิกใช้แล้ว
                    </span>
                  )}
                  {selected.isVowelPart && (
                    <span className="text-xs font-bold bg-[#E6FFED] text-[#176132] px-2.5 py-0.5 rounded-full">
                      เป็นส่วนประกอบของสระได้!
                    </span>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={() => handleTap(selected)}
              className="btn-candy bg-white border-2 border-current/30 shadow-[0_3px_0_rgba(0,0,0,0.12)] rounded-2xl px-4 py-2.5 font-bold text-sm flex items-center gap-1.5"
            >
              <Volume2 className="w-5 h-5" /> ฟังอีกครั้ง
            </button>
          </div>
        )}

        {/* 44 letters grid */}
        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-11 gap-2">
          {list.map((c) => {
            const st = CLS_STYLE[c.cls];
            const isSel = selected?.ch === c.ch;
            return (
              <button
                key={c.ch}
                onClick={() => handleTap(c)}
                className={`btn-candy aspect-square rounded-2xl border-[3px] flex flex-col items-center justify-center font-display font-bold text-2xl sm:text-3xl transition-transform ${
                  isSel ? 'scale-110 ring-2 ring-[#3B2A22]' : ''
                }`}
                style={{
                  background: st.bg,
                  borderColor: st.border,
                  color: st.text,
                  boxShadow: `0 4px 0 ${st.border}`,
                }}
              >
                {c.ch}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
