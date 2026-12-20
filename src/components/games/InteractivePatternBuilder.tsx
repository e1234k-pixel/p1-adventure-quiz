import React, { useState } from 'react';
import { RotateCcw, CheckCircle2 } from 'lucide-react';
import type { AudioSettings } from '../../types';
import { playCorrect, playWrong, playFanfare, speakThai } from '../../audio/soundEngine';
import { SvgShape2D, type Shape2D } from '../visuals/GeometryVisuals';
import { Mascot } from '../Mascot';
import { ConfettiOverlay } from '../ConfettiOverlay';

interface PatternSlot {
  shape: Shape2D;
  color: string;
  size: 'sm' | 'md' | 'lg';
  key: string;
}

const LEVELS: {
  title: string;
  rule: string;
  given: PatternSlot[];
  answers: string[];
  palette: PatternSlot[];
}[] = [
  {
    title: 'ขบวนที่ 1: แบบรูปสี',
    rule: 'แดง ➜ เหลือง ➜ ฟ้า ซ้ำไปเรื่อย ๆ',
    given: [
      { shape: 'circle', color: '#EF5350', size: 'md', key: 'r' },
      { shape: 'circle', color: '#FDD835', size: 'md', key: 'y' },
      { shape: 'circle', color: '#42A5F5', size: 'md', key: 'b' },
    ],
    answers: ['r', 'y', 'b'],
    palette: [
      { shape: 'circle', color: '#EF5350', size: 'md', key: 'r' },
      { shape: 'circle', color: '#FDD835', size: 'md', key: 'y' },
      { shape: 'circle', color: '#42A5F5', size: 'md', key: 'b' },
    ],
  },
  {
    title: 'ขบวนที่ 2: แบบรูปรูปร่าง',
    rule: 'สามเหลี่ยม ➜ สี่เหลี่ยม ➜ วงรี',
    given: [
      { shape: 'triangle', color: '#66BB6A', size: 'md', key: 't' },
      { shape: 'square', color: '#FFA726', size: 'md', key: 's' },
      { shape: 'oval', color: '#AB47BC', size: 'md', key: 'o' },
    ],
    answers: ['t', 's', 'o'],
    palette: [
      { shape: 'triangle', color: '#66BB6A', size: 'md', key: 't' },
      { shape: 'square', color: '#FFA726', size: 'md', key: 's' },
      { shape: 'oval', color: '#AB47BC', size: 'md', key: 'o' },
    ],
  },
  {
    title: 'ขบวนที่ 3: แบบรูปขนาด',
    rule: 'ใหญ่ ➜ เล็ก ➜ ใหญ่ ➜ เล็ก',
    given: [
      { shape: 'circle', color: '#FF8FAB', size: 'lg', key: 'L' },
      { shape: 'circle', color: '#FF8FAB', size: 'sm', key: 'S' },
      { shape: 'circle', color: '#FF8FAB', size: 'lg', key: 'L' },
      { shape: 'circle', color: '#FF8FAB', size: 'sm', key: 'S' },
    ],
    answers: ['L', 'S'],
    palette: [
      { shape: 'circle', color: '#FF8FAB', size: 'lg', key: 'L' },
      { shape: 'circle', color: '#FF8FAB', size: 'sm', key: 'S' },
    ],
  },
];

export const InteractivePatternBuilder: React.FC<{
  settings: AudioSettings;
  onComplete: () => void;
  onBack: () => void;
}> = ({ settings, onComplete, onBack }) => {
  const [lvl, setLvl] = useState(0);
  const [slots, setSlots] = useState<(PatternSlot | null)[]>(LEVELS[0].answers.map(() => null));
  const [msg, setMsg] = useState<string>('');
  const [ok, setOk] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);

  const cur = LEVELS[lvl];

  const handlePick = (item: PatternSlot) => {
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx === -1) return;
    const next = [...slots];
    next[emptyIdx] = item;
    setSlots(next);
    setOk(null);
    setMsg('');
  };

  const clearSlot = (idx: number) => {
    if (done) return;
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
  };

  const check = () => {
    if (slots.some((s) => s === null)) {
      playWrong(settings.sfxEnabled);
      setOk(false);
      setMsg('เติมโบกี้ให้ครบทุกช่องก่อนนะจ๊ะ!');
      return;
    }
    const right = cur.answers.every((ans, i) => slots[i]?.key === ans);
    if (right) {
      playCorrect(settings.sfxEnabled, lvl + 1);
      if (lvl === LEVELS.length - 1) {
        setDone(true);
        setOk(true);
        setMsg('สุดยอดเลย! ต่อขบวนรถไฟแบบรูปครบหมดแล้ว!');
        playFanfare(settings.sfxEnabled);
        speakThai('เก่งมากเลย ต่อขบวนรถไฟแบบรูปสำเร็จหมดแล้วจ้า', settings);
        onComplete();
      } else {
        setOk(true);
        setMsg('ถูกต้องเป๊ะเลย! ไปขบวนต่อไปกันเถอะ');
        speakThai('เก่งมากจ้า ไปขบวนต่อไปกันเลย', settings);
        setTimeout(() => {
          const nextLvl = lvl + 1;
          setLvl(nextLvl);
          setSlots(LEVELS[nextLvl].answers.map(() => null));
          setOk(null);
          setMsg('');
        }, 1200);
      }
    } else {
      playWrong(settings.sfxEnabled);
      setOk(false);
      setMsg('ลองดูชุดที่ซ้ำข้างหน้าอีกครั้ง แล้วแตะช่องเพื่อเปลี่ยนได้นะ!');
    }
  };

  const pxSize = (s: 'sm' | 'md' | 'lg') => (s === 'sm' ? 30 : s === 'lg' ? 60 : 46);

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 pb-10">
      <ConfettiOverlay active={done} seed={77} />
      <div className="card-storybook p-5 sm:p-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <span className="bg-[#EDE3FF] text-[#452486] font-display font-bold text-xs sm:text-sm px-3 py-1 rounded-full">
            {cur.title} ({lvl + 1}/{LEVELS.length})
          </span>
          <span className="text-xs font-bold text-[#7C53D9]">M51 ใบงานที่ 24–26</span>
        </div>

        <Mascot
          mood={done || ok ? 'cheer' : ok === false ? 'think' : 'happy'}
          size="sm"
          bubble={msg || `แตะรูปด้านล่างเพื่อต่อขบวนรถไฟ: ${cur.rule}`}
          className="mb-4"
        />

        {/* Train track */}
        <div className="bg-[#F5FBFF] border-[3px] border-[#C5E4F7] rounded-3xl p-4 mb-5">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            <span className="text-4xl">🚂</span>
            {cur.given.map((g, i) => (
              <div
                key={i}
                className="w-16 h-16 sm:w-20 sm:h-20 bg-white border-[3px] border-[#A8D5F0] rounded-2xl flex items-center justify-center shadow-[0_4px_0_#85C0E3]"
              >
                <SvgShape2D shape={g.shape} color={g.color} size={pxSize(g.size)} />
              </div>
            ))}
            {slots.map((s, i) => (
              <button
                key={i}
                onClick={() => clearSlot(i)}
                title="แตะเพื่อลบ"
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-[3px] flex items-center justify-center transition-all ${
                  s
                    ? 'bg-[#FFFDF5] border-[#7ED09B] shadow-[0_4px_0_#52B073] cursor-pointer'
                    : 'bg-[#FFF3CC] border-dashed border-[#E0A11B] text-[#C48200] font-display font-bold text-2xl animate-pulse'
                }`}
              >
                {s ? <SvgShape2D shape={s.shape} color={s.color} size={pxSize(s.size)} /> : '?'}
              </button>
            ))}
          </div>
          <div className="h-2.5 bg-[#C2A47E] rounded-full mt-3 opacity-60" />
        </div>

        {/* Palette */}
        {!done && (
          <div className="flex flex-col items-center gap-3 mb-5">
            <span className="thai-text text-sm font-bold text-[#6B5346]">แตะเลือกรูปใส่โบกี้ที่ว่าง:</span>
            <div className="flex flex-wrap justify-center gap-3">
              {cur.palette.map((p) => (
                <button
                  key={p.key}
                  onClick={() => handlePick(p)}
                  className="btn-candy w-20 h-20 sm:w-24 sm:h-24 bg-white border-[3px] border-[#E8D7B9] shadow-[0_5px_0_#DEC8A4] rounded-3xl flex flex-col items-center justify-center"
                >
                  <SvgShape2D shape={p.shape} color={p.color} size={pxSize(p.size)} />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          {!done ? (
            <>
              <button
                onClick={() => {
                  setSlots(cur.answers.map(() => null));
                  setOk(null);
                  setMsg('');
                }}
                className="btn-candy bg-[#F3EFEA] border-2 border-[#D6CBBF] shadow-[0_4px_0_#C0B2A2] text-[#6B5346] rounded-2xl px-5 py-3 font-display font-bold"
              >
                <RotateCcw className="w-4 h-4 inline mr-1" /> ล้างใหม่
              </button>
              <button
                onClick={check}
                className="btn-candy bg-[#55C77E] border-2 border-[#319C59] shadow-[0_5px_0_#267D47] text-white rounded-2xl px-8 py-3 font-display font-bold text-lg flex items-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" /> ตรวจขบวนรถไฟ
              </button>
            </>
          ) : (
            <button
              onClick={onBack}
              className="btn-candy bg-[#7C53D9] border-2 border-[#5D36B8] shadow-[0_4px_0_#462496] text-white rounded-2xl px-7 py-3 font-display font-bold"
            >
              กลับหน้าด่าน
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
