import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Star, Play, Gamepad2 } from 'lucide-react';
import type { IslandDef, MiniGameType, ProgressState, StageDef } from '../../types';
import { Mascot } from '../Mascot';

interface IslandViewProps {
  island: IslandDef;
  progress: ProgressState;
  onBack: () => void;
  onOpenStudy: () => void;
  onStartStage: (stage: StageDef) => void;
  onOpenMiniGame: (game: MiniGameType, title: string) => void;
}

export const IslandView: React.FC<IslandViewProps> = ({
  island,
  progress,
  onBack,
  onOpenStudy,
  onStartStage,
  onOpenMiniGame,
}) => {
  // For t27p1 (20 sets), group neatly into 4 wings of 5 sets!
  const [wing, setWing] = useState<number>(0);
  const isT27 = island.id === 't27p1';
  const wings = [
    { label: 'ชุด 1–5', sub: 'พยัญชนะ สระ ไตรยางศ์' },
    { label: 'ชุด 6–10', sub: 'ผันวรรณยุกต์' },
    { label: 'ชุด 11–15', sub: 'มาตรา & สระเปลี่ยนรูป' },
    { label: 'ชุด 16–20', sub: 'คำคล้องจอง ควบกล้ำ ประโยค' },
  ];

  const visibleStages = isT27 ? island.stages.slice(wing * 5, wing * 5 + 5) : island.stages;

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 pb-12 space-y-5">
      {/* Island header */}
      <div
        className="rounded-[32px] border-[3px] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{
          background: island.theme.bg,
          borderColor: island.theme.border,
          boxShadow: `0 7px 0 ${island.theme.shadow}`,
        }}
      >
        <div className="space-y-2 text-center sm:text-left">
          <button
            onClick={onBack}
            className="btn-candy bg-white border-2 border-[#E4D4B8] shadow-[0_3px_0_#D1BC99] text-[#5C4639] rounded-2xl px-3.5 py-1.5 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> กลับแผนที่เกาะ
          </button>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <span className="text-4xl sm:text-5xl">{island.emoji}</span>
            <h1
              className="font-display font-bold text-2xl sm:text-3xl"
              style={{ color: island.theme.text }}
            >
              {island.name}
            </h1>
          </div>
          <p className="thai-text text-sm text-[#543F33]">{island.description}</p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
            <button
              onClick={onOpenStudy}
              className="btn-candy bg-[#FFE694] border-2 border-[#DFAC2D] shadow-[0_4px_0_#C28F14] text-[#5D3C00] rounded-2xl px-4 py-2 font-display font-bold text-sm flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" /> ห้องทบทวนก่อนสอบ
            </button>
          </div>
        </div>
        <Mascot mood="happy" size="md" />
      </div>

      {/* Bonus interactive mini-games */}
      {island.bonusGames && island.bonusGames.length > 0 && (
        <div className="space-y-2.5">
          <h2 className="font-display font-bold text-lg text-[#4A3327] flex items-center gap-2 px-1">
            <Gamepad2 className="w-5 h-5 text-[#FF7C6E]" /> มินิเกมลงมือเล่นเอง!
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {island.bonusGames.map((g) => {
              const cleared = progress.miniGamesCompleted.includes(g.id);
              return (
                <button
                  key={g.id}
                  onClick={() => onOpenMiniGame(g.id, g.title)}
                  className="btn-candy bg-white border-[3px] border-[#FFD37A] shadow-[0_6px_0_#EBB74F] rounded-3xl p-4 text-left flex items-center gap-3"
                >
                  <div className="w-14 h-14 bg-[#FFF4CC] rounded-2xl flex items-center justify-center text-3xl shrink-0">
                    {g.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-bold text-base text-[#5E3E00] flex items-center gap-1.5 flex-wrap">
                      {g.title}
                      {cleared ? (
                        <span className="text-xs bg-[#DFF8E5] text-[#176132] px-2 py-0.5 rounded-full">เล่นแล้ว ✓</span>
                      ) : (
                        <span className="text-xs bg-[#FFF0B8] text-[#7A5200] px-2 py-0.5 rounded-full">+2 ⭐</span>
                      )}
                    </div>
                    <p className="thai-text text-xs text-[#6B5346] mt-0.5">{g.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Wing Tabs for T27-P1 */}
      {isT27 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {wings.map((w, i) => (
            <button
              key={w.label}
              onClick={() => setWing(i)}
              className={`btn-candy rounded-2xl border-[3px] p-2.5 text-center ${
                wing === i
                  ? 'bg-[#7A49CC] border-[#5D33A8] shadow-[0_4px_0_#462285] text-white'
                  : 'bg-white border-[#DECFFA] shadow-[0_4px_0_#C9B1F2] text-[#4E2A8F]'
              }`}
            >
              <div className="font-display font-bold text-sm sm:text-base">{w.label}</div>
              <div className={`text-[11px] font-semibold ${wing === i ? 'text-white/90' : 'text-[#7B60AD]'}`}>
                {w.sub}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Stages list */}
      <div className="space-y-3">
        <h2 className="font-display font-bold text-lg text-[#4A3327] px-1">
          🎯 เลือกด่านแบบทดสอบ ({visibleStages.length} ด่าน)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {visibleStages.map((st, idx) => {
            const rec = progress.stageRecords[st.id];
            const stars = rec?.stars || 0;
            return (
              <button
                key={st.id}
                onClick={() => onStartStage(st)}
                className="btn-candy bg-white border-[3px] border-[#F0DEC0] shadow-[0_6px_0_#E3CFAF] rounded-[26px] p-4 text-left flex flex-col gap-3"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-13 h-13 rounded-2xl flex items-center justify-center text-3xl shrink-0 border-2 border-white shadow-sm"
                    style={{ background: st.badgeColor + '33' }}
                  >
                    {st.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold text-[#8A715F]">
                      {isT27 ? `ข้อสอบ ${st.questions.length} ข้อ` : `ด่านที่ ${idx + 1} • ${st.questions.length} ข้อ`}
                    </span>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#3B2A22] leading-snug">
                      {st.title}
                    </h3>
                    <p className="thai-text text-xs text-[#6B5346] mt-0.5">{st.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        className={`w-5 h-5 ${
                          n <= stars
                            ? 'text-[#F5A623] fill-[#FFD147]'
                            : 'text-[#DDD1BE] fill-[#EFE7D9]'
                        }`}
                      />
                    ))}
                    {rec && (
                      <span className="text-xs font-bold text-[#6B5346] ml-1.5">
                        ดีสุด {rec.bestScore}/{rec.total}
                      </span>
                    )}
                  </div>
                  <span
                    className="inline-flex items-center gap-1 text-white font-display font-bold text-xs px-3.5 py-1.5 rounded-full"
                    style={{ background: island.theme.accent }}
                  >
                    <Play className="w-3.5 h-3.5 fill-white" /> เริ่มเลย
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
