import React, { useState } from 'react';
import { Volume2, CheckCircle2, RotateCcw } from 'lucide-react';
import type { AudioSettings } from '../../types';
import { playCorrect, playWrong, playFanfare, speakThai } from '../../audio/soundEngine';
import { Mascot } from '../Mascot';
import { ConfettiOverlay } from '../ConfettiOverlay';

const BRUSHES = [
  { id: 1, len: 19, color: '#FF7043' },
  { id: 2, len: 22, color: '#AB47BC' },
  { id: 3, len: 16, color: '#29B6F6' },
  { id: 4, len: 14, color: '#66BB6A' },
  { id: 5, len: 18, color: '#FFA726' },
  { id: 6, len: 10, color: '#EC407A' },
];

const BOXES = [
  { key: 'pink', name: 'กล่องสีชมพู', len: 20, hint: 'ยาว 20 ซม.', bg: '#FFE0EB', border: '#E8739A', text: '#872245' },
  { key: 'green', name: 'กล่องสีเขียว', len: 15, hint: 'สั้นกว่าสีชมพู 5 ซม. (= 15 ซม.)', bg: '#DCF7E5', border: '#55B97B', text: '#175E34' },
  { key: 'red', name: 'กล่องสีแดง', len: 13, hint: 'สั้นกว่าสีเขียว 2 ซม. (= 13 ซม.)', bg: '#FFE1DD', border: '#E26A5E', text: '#84241C' },
];

export const InteractivePaintboxGame: React.FC<{
  settings: AudioSettings;
  onComplete: () => void;
  onBack: () => void;
}> = ({ settings, onComplete, onBack }) => {
  const [boxIdx, setBoxIdx] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [done, setDone] = useState(false);

  const box = BOXES[boxIdx];
  const expected = BRUSHES.filter((b) => b.len <= box.len).map((b) => b.id);

  const toggleBrush = (id: number) => {
    if (done) return;
    setFeedback(null);
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const checkAnswer = () => {
    const ok =
      selected.length === expected.length && expected.every((id) => selected.includes(id));
    if (ok) {
      playCorrect(settings.sfxEnabled, boxIdx + 1);
      if (boxIdx === BOXES.length - 1) {
        setDone(true);
        playFanfare(settings.sfxEnabled);
        speakThai('เก่งมากเลย จัดแปรงทาสีลงกล่องได้ครบทั้ง 3 กล่องแล้วจ้า', settings);
        setFeedback({ ok: true, msg: 'เย้! ครบทั้ง 3 กล่องแล้ว เก่งสุด ๆ เลย!' });
        onComplete();
      } else {
        setFeedback({ ok: true, msg: `ถูกต้องจ้า! ${box.name} (${box.len} ซม.) ใส่แปรงหมายเลข ${expected.join(', ')} ได้` });
        speakThai(`เก่งมากจ้า ${box.name} ใส่ได้ถูกต้องเลย`, settings);
        setTimeout(() => {
          setBoxIdx((b) => b + 1);
          setSelected([]);
          setFeedback(null);
        }, 1250);
      }
    } else {
      playWrong(settings.sfxEnabled);
      setFeedback({
        ok: false,
        msg: `ลองเช็กใหม่นะ! เลือกเฉพาะแปรงที่ยาวไม่เกิน ${box.len} ซม. จ้า`,
      });
      speakThai(`ลองเช็กดูใหม่นะจ๊ะ เลือกแปรงที่ยาวไม่เกิน ${box.len} เซนติเมตร`, settings);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 pb-10 space-y-4">
      <ConfettiOverlay active={done} seed={42} />
      <div className="card-storybook p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
          <span className="bg-[#FFE694] text-[#664100] font-display font-bold text-xs sm:text-sm px-3 py-1 rounded-full">
            กล่องที่ {boxIdx + 1} / {BOXES.length} • M39 ใบงานที่ 33
          </span>
          <button
            onClick={() =>
              speakThai(`เลือกแปรงทาสีที่ใส่ใน${box.name} ยาว ${box.len} เซนติเมตร ได้ทั้งหมดเลยนะจ๊ะ`, settings, true)
            }
            className="btn-candy bg-[#DDF4FF] border-2 border-[#78C7F2] shadow-[0_3px_0_#53A8DB] text-[#145577] rounded-2xl px-3 py-1.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
          >
            <Volume2 className="w-4 h-4" /> ฟังโจทย์
          </button>
        </div>

        <Mascot
          mood={done || feedback?.ok ? 'cheer' : feedback?.ok === false ? 'think' : 'happy'}
          size="sm"
          bubble={
            feedback?.msg ||
            `แตะเลือกแปรงทาสีทุกอันที่ใส่ใน "${box.name}" (${box.hint}) ได้พอดีเลยนะจ๊ะ!`
          }
          className="mb-4"
        />

        <div
          className="rounded-3xl border-[3px] p-4 mb-4 text-center"
          style={{ background: box.bg, borderColor: box.border, color: box.text }}
        >
          <div className="font-display font-bold text-xl sm:text-2xl">
            📦 {box.name} — ยาว {box.len} ซม.
          </div>
          <div className="thai-text text-xs sm:text-sm font-semibold mt-0.5">{box.hint}</div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
          {BRUSHES.map((b) => {
            const picked = selected.includes(b.id);
            return (
              <button
                key={b.id}
                onClick={() => toggleBrush(b.id)}
                className={`btn-candy rounded-2xl border-[3px] p-3 flex flex-col items-center gap-2 transition-all ${
                  picked
                    ? 'bg-[#FFF3CC] border-[#E0A11B] shadow-[0_5px_0_#C8890D] scale-[1.02]'
                    : 'bg-white border-[#EFE0C4] shadow-[0_4px_0_#E3CFAF]'
                }`}
              >
                <span className="font-display font-bold text-sm text-[#4A3327]">
                  {picked ? '✅ ' : ''}แปรง #{b.id}
                </span>
                <div className="w-full h-5 bg-[#F4EFE4] rounded-full overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${(b.len / 22) * 100}%`, background: b.color }}
                  />
                </div>
                <span className="font-display font-bold text-base text-[#3B2A22]">{b.len} ซม.</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {!done ? (
            <button
              onClick={checkAnswer}
              className="btn-candy bg-[#55C77E] hover:bg-[#49B870] border-2 border-[#319C59] shadow-[0_5px_0_#267D47] text-white rounded-2xl px-8 py-3 font-display font-bold text-lg flex items-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" /> ตรวจคำตอบ
            </button>
          ) : (
            <>
              <button
                onClick={() => {
                  setBoxIdx(0);
                  setSelected([]);
                  setFeedback(null);
                  setDone(false);
                }}
                className="btn-candy bg-[#FFE694] border-2 border-[#E0A11B] shadow-[0_4px_0_#C8890D] text-[#5D3C00] rounded-2xl px-6 py-3 font-display font-bold text-base flex items-center gap-2"
              >
                <RotateCcw className="w-5 h-5" /> เล่นอีกครั้ง
              </button>
              <button
                onClick={onBack}
                className="btn-candy bg-[#5AB9EA] border-2 border-[#3495C9] shadow-[0_4px_0_#2478A6] text-white rounded-2xl px-6 py-3 font-display font-bold text-base"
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
