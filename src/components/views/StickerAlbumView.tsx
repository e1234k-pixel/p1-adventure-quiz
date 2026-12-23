import React from 'react';
import { ArrowLeft, Lock, Gamepad2 } from 'lucide-react';
import { STICKERS } from '../../data/stickers';
import type { ProgressState } from '../../types';
import { Mascot } from '../Mascot';

export const StickerAlbumView: React.FC<{
  progress: ProgressState;
  onBack: () => void;
  onGoMiniGames?: () => void;
}> = ({ progress, onBack, onGoMiniGames }) => {
  const unlocked = progress.unlockedStickers.length;
  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 pb-12 space-y-5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <button
          onClick={onBack}
          className="btn-candy bg-white border-2 border-[#E4D4B8] shadow-[0_3px_0_#D1BC99] text-[#5C4639] rounded-2xl px-4 py-2 font-bold text-sm inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> กลับหน้าหลัก
        </button>
        <span className="bg-[#FFE6EF] text-[#7D1D41] font-display font-bold text-sm px-4 py-1.5 rounded-full">
          ปลดล็อกแล้ว {unlocked} / {STICKERS.length} ดวง
        </span>
      </div>

      <div className="card-storybook p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5">
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#7D1D41]">
              ✨ สมุดสติกเกอร์ของคนเก่ง
            </h1>
            <p className="thai-text text-sm text-[#6B5346]">
              ตะลุยด่านและเล่นมินิเกมให้ครบ เพื่อสะสมสติกเกอร์น่ารัก ๆ ให้เต็มสมุดเลย!
            </p>
          </div>
          <Mascot mood="cheer" size="sm" animate={false} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
          {STICKERS.map((s) => {
            const has = progress.unlockedStickers.includes(s.id);
            return (
              <div
                key={s.id}
                className={`rounded-3xl border-[3px] p-4 text-center flex flex-col items-center gap-1.5 transition-all ${
                  has
                    ? 'border-[#F0C882] shadow-[0_5px_0_#E3B66B]'
                    : 'bg-[#F5F1EA] border-dashed border-[#D8CFC0] opacity-70'
                }`}
                style={{ background: has ? s.color : undefined }}
              >
                <div className="w-16 h-16 rounded-2xl bg-white/85 flex items-center justify-center text-4xl shadow-sm">
                  {has ? s.emoji : <Lock className="w-7 h-7 text-[#B0A393]" />}
                </div>
                <h3 className="font-display font-bold text-sm text-[#3B2A22] mt-1">{s.title}</h3>
                <p className="thai-text text-[11px] text-[#6B5346]">{s.desc}</p>
                {s.id === 'minigame-fan' && !has && (
                  <div className="mt-1 flex flex-col items-center gap-1.5">
                    <span className="text-[11px] font-bold bg-white/90 text-[#1D5575] px-2.5 py-0.5 rounded-full border border-[#BBDDF2]">
                      เล่นแล้ว {progress.miniGamesCompleted.length} / 2 เกม
                    </span>
                    {onGoMiniGames && (
                      <button
                        onClick={onGoMiniGames}
                        className="btn-candy bg-[#5AB9EA] border-2 border-[#2E8BC0] shadow-[0_3px_0_#216F9C] text-white text-[11px] font-display font-bold px-3 py-1 rounded-full inline-flex items-center gap-1"
                      >
                        <Gamepad2 className="w-3.5 h-3.5" /> ไปเล่นมินิเกม
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
