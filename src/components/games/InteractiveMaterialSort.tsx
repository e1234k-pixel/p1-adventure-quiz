import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { AudioSettings } from '../../types';
import { playCorrect, playWrong, playFanfare, speakThai } from '../../audio/soundEngine';
import { Mascot } from '../Mascot';
import { ConfettiOverlay } from '../ConfettiOverlay';

type MatKey = 'wood' | 'fabric' | 'metal' | 'glass' | 'rubber' | 'plastic';

const MATERIALS: { key: MatKey; title: string; emoji: string; bg: string; border: string; shadow: string; text: string }[] = [
  { key: 'wood', title: 'ไม้', emoji: '🪵', bg: '#FBEBD8', border: '#C99560', shadow: '#A5713E', text: '#5D3918' },
  { key: 'fabric', title: 'ผ้า', emoji: '🧵', bg: '#FFE5EE', border: '#EB84A9', shadow: '#C85E84', text: '#7C1D41' },
  { key: 'metal', title: 'โลหะ', emoji: '🔩', bg: '#E6ECEF', border: '#8FA2AC', shadow: '#6E828C', text: '#2C3D45' },
  { key: 'glass', title: 'แก้ว', emoji: '🪟', bg: '#E0F7FA', border: '#4DB6C7', shadow: '#2F94A5', text: '#144D57' },
  { key: 'rubber', title: 'ยาง', emoji: '🎈', bg: '#FFF4CC', border: '#E5B43B', shadow: '#C4921B', text: '#6A4700' },
  { key: 'plastic', title: 'พลาสติก', emoji: '🧴', bg: '#EDE3FF', border: '#A784F0', shadow: '#835FD4', text: '#3F1F75' },
];

const ITEMS: { name: string; emoji: string; mat: MatKey }[] = [
  { name: 'ตุ๊กตาหมี', emoji: '🧸', mat: 'fabric' },
  { name: 'หม้อต้ม', emoji: '🍲', mat: 'metal' },
  { name: 'ขวดน้ำพกพา', emoji: '🍼', mat: 'plastic' },
  { name: 'เขียงไม้', emoji: '🪵', mat: 'wood' },
  { name: 'ลูกโป่ง', emoji: '🎈', mat: 'rubber' },
  { name: 'แก้วน้ำใส', emoji: '🥛', mat: 'glass' },
  { name: 'เสื้อยืด', emoji: '👕', mat: 'fabric' },
  { name: 'กุญแจ', emoji: '🔑', mat: 'metal' },
];

export const InteractiveMaterialSort: React.FC<{
  settings: AudioSettings;
  onComplete: () => void;
  onBack: () => void;
}> = ({ settings, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [sorted, setSorted] = useState<Partial<Record<MatKey, string[]>>>({});
  const [msg, setMsg] = useState('');
  const [wrong, setWrong] = useState(false);
  const [done, setDone] = useState(false);

  const cur = ITEMS[idx];

  const drop = (m: MatKey) => {
    if (done) return;
    if (m === cur.mat) {
      playCorrect(settings.sfxEnabled, idx + 1);
      setSorted((prev) => ({ ...prev, [m]: [...(prev[m] || []), cur.name] }));
      setWrong(false);
      if (idx === ITEMS.length - 1) {
        setDone(true);
        playFanfare(settings.sfxEnabled);
        setMsg('ยอดเยี่ยม! แยกของใช้ตามชนิดวัสดุได้ครบทั้ง 8 ชิ้น!');
        speakThai('เก่งมากเลยจ้า แยกสิ่งของตามชนิดวัสดุครบหมดแล้ว', settings);
        onComplete();
      } else {
        setMsg(`ถูกต้อง! "${cur.name}" ทำจาก "${MATERIALS.find((x) => x.key === m)?.title}" จ้า`);
        setIdx((i) => i + 1);
      }
    } else {
      playWrong(settings.sfxEnabled);
      setWrong(true);
      setMsg(`เอ๊ะ! ลองคิดดูใหม่นะว่า "${cur.name}" ทำมาจากวัสดุอะไร?`);
      window.setTimeout(() => setWrong(false), 600);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 pb-10">
      <ConfettiOverlay active={done} seed={102} />
      <div className="card-storybook p-5 sm:p-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <span className="bg-[#FFF0D1] text-[#6E4500] font-display font-bold text-xs sm:text-sm px-3 py-1 rounded-full">
            ชิ้นที่ {Math.min(idx + 1, ITEMS.length)} / {ITEMS.length} • วิทย์ ป.1 เล่ม 2 (ว 2.1)
          </span>
          <span className="text-xs font-bold text-[#9C6500]">แยกวัสดุ 6 ชนิด</span>
        </div>

        <Mascot
          mood={done ? 'cheer' : wrong ? 'think' : 'happy'}
          size="sm"
          bubble={msg || 'แตะเลือกกล่องวัสดุที่ใช้ทำของชิ้นนี้ได้เลยจ้า!'}
          className="mb-4"
        />

        {!done && (
          <div className={`flex justify-center mb-5 ${wrong ? 'animate-wiggle-soft' : ''}`}>
            <div className="bg-white border-4 border-[#F2CFA0] shadow-[0_6px_0_#E3B87F] rounded-[30px] px-10 py-4 text-center flex flex-col items-center gap-1">
              <span className="text-6xl">{cur.emoji}</span>
              <span className="font-display font-bold text-2xl text-[#3B2A22]">{cur.name}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
          {MATERIALS.map((m) => (
            <button
              key={m.key}
              disabled={done}
              onClick={() => drop(m.key)}
              className="btn-candy rounded-2xl border-[3px] p-3 flex flex-col items-center gap-1 text-center"
              style={{
                background: m.bg,
                borderColor: m.border,
                boxShadow: `0 5px 0 ${m.shadow}`,
                color: m.text,
              }}
            >
              <span className="text-2xl">{m.emoji}</span>
              <span className="font-display font-bold text-lg">{m.title}</span>
              <div className="flex flex-wrap justify-center gap-1 min-h-[20px]">
                {(sorted[m.key] || []).map((it) => (
                  <span key={it} className="bg-white/90 text-[#3B2A22] text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                    {it}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        {done && (
          <div className="flex justify-center gap-3">
            <button
              onClick={() => {
                setIdx(0);
                setSorted({});
                setMsg('');
                setDone(false);
              }}
              className="btn-candy bg-[#FFE694] border-2 border-[#E0A11B] shadow-[0_4px_0_#C8890D] text-[#5D3C00] rounded-2xl px-6 py-3 font-display font-bold flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> เล่นใหม่
            </button>
            <button
              onClick={onBack}
              className="btn-candy bg-[#D97706] border-2 border-[#B45309] shadow-[0_4px_0_#92400E] text-white rounded-2xl px-6 py-3 font-display font-bold"
            >
              กลับหน้าด่าน
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
