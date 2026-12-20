import React, { useEffect } from 'react';
import { Star, RotateCcw, ArrowRight, Home, RefreshCw, Sparkles } from 'lucide-react';
import type { AudioSettings, QuizQuestion, StageDef } from '../../types';
import { STICKERS } from '../../data/stickers';
import { playFanfare, playStickerUnlock, speakThai } from '../../audio/soundEngine';
import { Mascot } from '../Mascot';
import { ConfettiOverlay } from '../ConfettiOverlay';

interface ResultViewProps {
  title: string;
  score: number;
  total: number;
  starsEarned: number;
  maxStreak: number;
  wrongQuestions: QuizQuestion[];
  newlyUnlocked: string[];
  nextStage?: StageDef;
  settings: AudioSettings;
  onRetryAll: () => void;
  onRetryWrong: () => void;
  onNextStage?: () => void;
  onBackHomeOrIsland: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  title,
  score,
  total,
  starsEarned,
  maxStreak,
  wrongQuestions,
  newlyUnlocked,
  nextStage,
  settings,
  onRetryAll,
  onRetryWrong,
  onNextStage,
  onBackHomeOrIsland,
}) => {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  // Matches the Thai worksheet rubric: ดีมาก (80%+), พอใช้/เก่งขึ้นแล้ว (50-79%), สู้ ๆ นะ (0-49%)
  const grade =
    pct >= 80
      ? { label: 'ดีมาก! เก่งสุดยอดเลย!', color: '#1A6E3B', bg: '#DFF8E5', border: '#4AC076' }
      : pct >= 50
        ? { label: 'พอใช้ • เก่งขึ้นแล้วนะ!', color: '#8A5600', bg: '#FFF4CC', border: '#E8B638' }
        : { label: 'สู้ ๆ นะ ลองเล่นอีกรอบ!', color: '#9E3126', bg: '#FFEBE8', border: '#EE8176' };

  useEffect(() => {
    playFanfare(settings.sfxEnabled);
    if (newlyUnlocked.length > 0) {
      const t = window.setTimeout(() => playStickerUnlock(settings.sfxEnabled), 650);
      return () => window.clearTimeout(t);
    }
    speakThai(`จบด่านแล้วจ้า ได้คะแนน ${score} เต็ม ${total} ${grade.label}`, settings);
  }, []);

  const newStickerDefs = STICKERS.filter((s) => newlyUnlocked.includes(s.id));

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-5 pb-12">
      <ConfettiOverlay active={pct >= 50} seed={score + total} count={32} />

      <div className="card-storybook p-6 sm:p-8 text-center space-y-5 animate-pop-in">
        <div className="inline-block bg-[#FFF3D6] text-[#805500] font-display font-bold text-xs sm:text-sm px-4 py-1 rounded-full">
          {title}
        </div>

        <Mascot
          mood={pct >= 50 ? 'cheer' : 'think'}
          size="xl"
          className="mx-auto"
        />

        {/* Stars earned */}
        <div className="flex items-center justify-center gap-3">
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              className={`w-12 h-12 sm:w-14 sm:h-14 transition-transform ${
                n <= starsEarned
                  ? 'text-[#F5A623] fill-[#FFD147] drop-shadow-md scale-110'
                  : 'text-[#DDD1BE] fill-[#EFE7D9]'
              }`}
            />
          ))}
        </div>

        <div>
          <div className="font-display font-bold text-5xl sm:text-6xl text-[#3B2A22]">
            {score} <span className="text-3xl text-[#9C8470]">/ {total}</span>
          </div>
          <div
            className="inline-block mt-2 px-5 py-1.5 rounded-full border-[3px] font-display font-bold text-base sm:text-lg"
            style={{ background: grade.bg, borderColor: grade.border, color: grade.color }}
          >
            {grade.label} ({pct}%)
          </div>
          {maxStreak >= 2 && (
            <div className="text-sm font-bold text-[#C94D2D] mt-2">
              🔥 ตอบถูกติดต่อกันสูงสุด {maxStreak} ข้อรวด!
            </div>
          )}
        </div>

        {/* Newly unlocked stickers */}
        {newStickerDefs.length > 0 && (
          <div className="bg-[#FFF4F8] border-[3px] border-[#F6B1C9] rounded-3xl p-4 space-y-2">
            <div className="font-display font-bold text-base text-[#8C2047] flex items-center justify-center gap-1.5">
              <Sparkles className="w-5 h-5" /> ปลดล็อกสติกเกอร์ใหม่!
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              {newStickerDefs.map((s) => (
                <div
                  key={s.id}
                  className="bg-white border-2 border-[#F2CAD8] rounded-2xl px-3.5 py-2 flex items-center gap-2 shadow-sm"
                >
                  <span className="text-2xl">{s.emoji}</span>
                  <span className="font-display font-bold text-sm text-[#4A2635]">{s.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {wrongQuestions.length > 0 && (
            <button
              onClick={onRetryWrong}
              className="btn-candy bg-[#FFB74D] border-2 border-[#DF8E1E] shadow-[0_5px_0_#BD7411] text-[#573300] rounded-2xl px-5 py-3 font-display font-bold text-base flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> ทบทวนข้อที่พลาด ({wrongQuestions.length})
            </button>
          )}
          <button
            onClick={onRetryAll}
            className="btn-candy bg-white border-2 border-[#E3D1B3] shadow-[0_5px_0_#D1BA96] text-[#5C4128] rounded-2xl px-5 py-3 font-display font-bold text-base flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" /> เล่นอีกรอบ
          </button>
          {nextStage && onNextStage && (
            <button
              onClick={onNextStage}
              className="btn-candy bg-[#55C77E] border-2 border-[#319C59] shadow-[0_5px_0_#267D47] text-white rounded-2xl px-6 py-3 font-display font-bold text-base flex items-center gap-2"
            >
              ด่านต่อไป <ArrowRight className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={onBackHomeOrIsland}
            className="btn-candy bg-[#5AB9EA] border-2 border-[#3495C9] shadow-[0_5px_0_#2478A6] text-white rounded-2xl px-6 py-3 font-display font-bold text-base flex items-center gap-2"
          >
            <Home className="w-5 h-5" /> กลับไปเลือกด่าน
          </button>
        </div>
      </div>
    </div>
  );
};
