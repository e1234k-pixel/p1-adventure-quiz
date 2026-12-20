import React, { useState } from 'react';
import { Trash2, CheckCircle2, Sparkles } from 'lucide-react';
import type { AudioSettings } from '../../types';
import { playCorrect, playPop, playFanfare, speakThai } from '../../audio/soundEngine';
import { SvgShape2D, type Shape2D } from '../visuals/GeometryVisuals';
import { Mascot } from '../Mascot';
import { ConfettiOverlay } from '../ConfettiOverlay';

const PROMPTS: { label: string; outer: Shape2D; inner: Shape2D }[] = [
  { label: 'วงกลม อยู่ใน รูปสี่เหลี่ยม', outer: 'square', inner: 'circle' },
  { label: 'วงรี อยู่ใน รูปสามเหลี่ยม', outer: 'triangle', inner: 'oval' },
  { label: 'รูปสามเหลี่ยม อยู่ใน วงกลม', outer: 'circle', inner: 'triangle' },
  { label: 'วงกลม อยู่ใน วงรี', outer: 'oval', inner: 'circle' },
];

const SHAPE_NAMES: Record<Shape2D, string> = {
  triangle: 'สามเหลี่ยม',
  square: 'สี่เหลี่ยม',
  rect: 'สี่เหลี่ยมผืนผ้า',
  circle: 'วงกลม',
  oval: 'วงรี',
};

const COLORS = ['#FF7C6E', '#FFD166', '#6AD49B', '#5AB9EA', '#B388FF', '#FF8FAB'];

export const InteractiveShapeCanvas: React.FC<{
  settings: AudioSettings;
  onComplete: () => void;
  onBack: () => void;
}> = ({ settings, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [outer, setOuter] = useState<{ shape: Shape2D; color: string } | null>(null);
  const [inner, setInner] = useState<{ shape: Shape2D; color: string } | null>(null);
  const [color, setColor] = useState(COLORS[3]);
  const [done, setDone] = useState(false);
  const [msg, setMsg] = useState('');

  const p = PROMPTS[idx];

  const placeShape = (s: Shape2D) => {
    playPop(settings.sfxEnabled);
    if (!outer) {
      setOuter({ shape: s, color });
    } else if (!inner) {
      setInner({ shape: s, color });
    } else {
      setOuter({ shape: s, color });
      setInner(null);
    }
    setMsg('');
  };

  const check = () => {
    if (outer?.shape === p.outer && inner?.shape === p.inner) {
      playCorrect(settings.sfxEnabled, idx + 1);
      if (idx === PROMPTS.length - 1) {
        setDone(true);
        playFanfare(settings.sfxEnabled);
        setMsg('ว้าว ศิลปินตัวจิ๋ว! วาดรูปตามโจทย์ครบหมดแล้ว!');
        speakThai('เก่งมากเลยจ้า วาดรูปเรขาคณิตครบทุกโจทย์แล้ว', settings);
        onComplete();
      } else {
        setMsg('สวยเป๊ะมากเลย! ไปข้อต่อไปกันเถอะ');
        speakThai('สวยมากเลยจ้า ถูกต้องแล้ว', settings);
        setTimeout(() => {
          setIdx((i) => i + 1);
          setOuter(null);
          setInner(null);
          setMsg('');
        }, 1100);
      }
    } else {
      setMsg(`ลองใหม่นะ! กดรูป "${SHAPE_NAMES[p.outer]}" (ชิ้นนอก) ก่อน แล้วกด "${SHAPE_NAMES[p.inner]}" (ชิ้นใน) จ้า`);
      speakThai(`กดรูป${SHAPE_NAMES[p.outer]}ก่อน แล้วกดรูป${SHAPE_NAMES[p.inner]}ใส่ข้างในนะจ๊ะ`, settings);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 pb-10">
      <ConfettiOverlay active={done} seed={51} />
      <div className="card-storybook p-5 sm:p-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <span className="bg-[#EDE3FF] text-[#452486] font-display font-bold text-xs sm:text-sm px-3 py-1 rounded-full">
            กระดานวาดรูป ({idx + 1}/{PROMPTS.length}) • M51 ใบงานที่ 13
          </span>
        </div>

        <Mascot
          mood={done ? 'cheer' : 'happy'}
          size="sm"
          bubble={msg || `โจทย์: วาง "${p.label}"`}
          className="mb-4"
        />

        {/* Canvas Preview */}
        <div className="relative mx-auto w-60 h-60 sm:w-72 sm:h-72 bg-white border-4 border-dashed border-[#C9B1F8] rounded-[32px] flex items-center justify-center shadow-inner mb-4">
          {!outer && (
            <div className="text-center text-[#9B82C9] font-bold px-4">
              <Sparkles className="w-8 h-8 mx-auto mb-1 opacity-60" />
              แตะรูปด้านล่างเพื่อวาง<br />"{SHAPE_NAMES[p.outer]}" ก่อนเลย!
            </div>
          )}
          {outer && (
            <div className="flex items-center justify-center animate-pop-in">
              <SvgShape2D shape={outer.shape} color={outer.color} size={200} />
            </div>
          )}
          {inner && (
            <div className="absolute inset-0 flex items-center justify-center animate-pop-in">
              <SvgShape2D shape={inner.shape} color={inner.color} size={92} />
            </div>
          )}
        </div>

        {/* Color picker */}
        <div className="flex justify-center gap-2.5 mb-4">
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              aria-label={`เลือกสี ${c}`}
              className={`w-10 h-10 rounded-full border-[3px] transition-transform ${
                color === c ? 'border-[#3B2A22] scale-115 shadow-md' : 'border-white shadow-sm'
              }`}
              style={{ background: c }}
            />
          ))}
        </div>

        {/* Shape stamps */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
          {(['triangle', 'square', 'circle', 'oval'] as Shape2D[]).map((sh) => (
            <button
              key={sh}
              onClick={() => placeShape(sh)}
              className="btn-candy bg-[#FFFDF8] border-[3px] border-[#E8D7B9] shadow-[0_4px_0_#DEC8A4] rounded-2xl p-2.5 flex flex-col items-center gap-1"
            >
              <SvgShape2D shape={sh} color={color} size={46} />
              <span className="thai-text text-xs font-bold text-[#4A3327]">{SHAPE_NAMES[sh]}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              setOuter(null);
              setInner(null);
              setMsg('');
            }}
            className="btn-candy bg-[#F3EFEA] border-2 border-[#D6CBBF] shadow-[0_4px_0_#C0B2A2] text-[#6B5346] rounded-2xl px-5 py-3 font-display font-bold flex items-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" /> ล้างกระดาน
          </button>
          {!done ? (
            <button
              onClick={check}
              className="btn-candy bg-[#55C77E] border-2 border-[#319C59] shadow-[0_5px_0_#267D47] text-white rounded-2xl px-8 py-3 font-display font-bold text-lg flex items-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" /> ตรวจภาพ
            </button>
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
