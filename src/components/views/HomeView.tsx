import React from 'react';
import { Star, Trophy, Sparkles, BookOpen, Play, Gamepad2 } from 'lucide-react';
import { ISLANDS } from '../../data/islands';
import type { IslandDef, IslandId, MiniGameType, ProgressState } from '../../types';
import { Mascot } from '../Mascot';

interface HomeViewProps {
  progress: ProgressState;
  onSelectIsland: (id: IslandId) => void;
  onOpenMiniGame: (game: MiniGameType, islandId: IslandId, title: string) => void;
  onOpenMock: () => void;
  onOpenStickers: () => void;
  onTapMascot: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  onSelectIsland,
  onOpenMiniGame,
  onOpenMock,
  onOpenStickers,
  onTapMascot,
}) => {
  const mathIslands = ISLANDS.filter((i) => i.subject === 'math');
  const thaiIslands = ISLANDS.filter((i) => i.subject === 'thai');
  const scienceIslands = ISLANDS.filter((i) => i.subject === 'science');
  const allMiniGames = ISLANDS.flatMap((isl) =>
    (isl.bonusGames || []).map((g) => ({ ...g, islandId: isl.id, islandName: isl.shortName, accent: isl.theme.accent, bg: isl.theme.bg, border: isl.theme.border }))
  );
  const doneMiniCount = allMiniGames.filter((g) => progress.miniGamesCompleted.includes(g.id)).length;

  const getIslandStars = (island: IslandDef) => {
    const earned = island.stages.reduce(
      (sum, st) => sum + (progress.stageRecords[st.id]?.stars || 0),
      0
    );
    const max = island.stages.length * 3;
    return { earned, max };
  };

  const renderCard = (island: IslandDef) => {
    const { earned, max } = getIslandStars(island);
    const pct = max > 0 ? Math.round((earned / max) * 100) : 0;
    const totalQ = island.stages.reduce((s, st) => s + st.questions.length, 0);
    return (
      <button
        key={island.id}
        onClick={() => onSelectIsland(island.id)}
        className="btn-candy text-left w-full rounded-[28px] border-[3px] p-4 sm:p-5 flex flex-col justify-between gap-3 transition-transform"
        style={{
          background: island.theme.bg,
          borderColor: island.theme.border,
          boxShadow: `0 7px 0 ${island.theme.shadow}, 0 12px 24px rgba(70,45,25,0.08)`,
        }}
      >
        <div className="flex items-start gap-3">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-2xl border-[3px] border-white shadow-sm flex items-center justify-center text-3xl sm:text-4xl shrink-0">
            {island.emoji}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
              <span
                className="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                style={{ background: island.theme.pill, color: island.theme.text }}
              >
                ด่าน {island.order} • {island.stages.length} บท • {totalQ} ข้อ
              </span>
              {island.bonusGames && island.bonusGames.length > 0 && (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFF0B8] text-[#6A4700] border border-[#ECC356]">
                  🎮 {island.bonusGames.length} มินิเกม
                </span>
              )}
            </div>
            <h3
              className="font-display font-bold text-lg sm:text-xl leading-snug"
              style={{ color: island.theme.text }}
            >
              {island.name}
            </h3>
            <p className="thai-text text-xs sm:text-sm text-[#5C4639] mt-0.5 line-clamp-2">
              {island.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 pt-1">
          <div className="flex-1 h-3.5 bg-white/85 rounded-full overflow-hidden border border-black/5">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, background: island.theme.accent }}
            />
          </div>
          <div className="flex items-center gap-1 bg-white/90 px-2.5 py-1 rounded-full border border-black/5 shrink-0">
            <Star className="w-4 h-4 text-[#F5A623] fill-[#FFD147]" />
            <span className="font-display font-bold text-xs text-[#6A4700]">
              {earned}/{max}
            </span>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 pb-12 space-y-6">
      {/* Hero Banner with illustrated floating island background */}
      <section className="relative rounded-[32px] overflow-hidden border-[3px] border-[#F0DEC0] shadow-[0_8px_0_#E6CFA9,0_16px_32px_rgba(90,60,30,0.12)] min-h-[250px] sm:min-h-[290px] flex flex-col justify-center">
        <img
          src={`${import.meta.env.BASE_URL}images/hero_island_bg.jpg`}
          alt="เกาะผจญภัยความรู้ ป.1"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/35 to-[#FFF8EB]/85" />

        <div className="relative z-10 px-5 sm:px-8 py-6 sm:py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-[#FFE694] border-2 border-[#E3B130] text-[#5F3F00] rounded-full px-3.5 py-1 text-xs sm:text-sm font-display font-bold mb-2 shadow-sm">
              <Sparkles className="w-4 h-4" /> เกมตะลุยข้อสอบเตรียมสอบ ป.1
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#3B2A22] drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]">
              เกาะผจญภัยความรู้ ป.1
            </h1>
            <p className="thai-text text-sm sm:text-base font-semibold text-[#543E32] mt-1.5 bg-white/70 inline-block rounded-2xl px-3 py-1">
              สนุกเหมือนเล่นเกม • มีเสียงอ่าน • แตะง่ายบนแท็บเล็ต
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2.5 mt-4">
              <button
                onClick={onOpenMock}
                className="btn-candy bg-[#FF7C6E] hover:bg-[#FF6959] border-2 border-[#D95547] shadow-[0_5px_0_#BF4235] text-white rounded-2xl px-5 py-3 font-display font-bold text-base sm:text-lg flex items-center gap-2"
              >
                <Trophy className="w-5 h-5" /> สนามสอบใหญ่ ป.1
              </button>
              <button
                onClick={onOpenStickers}
                className="btn-candy bg-white hover:bg-[#FFF9E6] border-2 border-[#E9CF9E] shadow-[0_5px_0_#DCC08D] text-[#5C4128] rounded-2xl px-5 py-3 font-display font-bold text-base flex items-center gap-2"
              >
                <BookOpen className="w-5 h-5 text-[#E8739A]" /> สติกเกอร์ ({progress.unlockedStickers.length}/18)
              </button>
              <a
                href="#minigames-zone"
                className="btn-candy bg-[#5AB9EA] hover:bg-[#49A8DA] border-2 border-[#2E8BC0] shadow-[0_5px_0_#216F9C] text-white rounded-2xl px-5 py-3 font-display font-bold text-base flex items-center gap-2"
              >
                <Gamepad2 className="w-5 h-5" /> มินิเกม ({doneMiniCount}/{allMiniGames.length})
              </a>
            </div>
          </div>

          <Mascot
            mood="happy"
            size="lg"
            bubble="สวัสดีจ้า! แตะเลือกเกาะที่อยากเล่นได้เลยนะ!"
            bubbleSide="top"
            onClick={onTapMascot}
          />
        </div>
      </section>

      {/* Math Adventure Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-3 bg-white/85 border-[3px] border-[#CDE9F8] rounded-3xl p-3 sm:p-4 shadow-sm">
          <img
            src={`${import.meta.env.BASE_URL}images/world_math.jpg`}
            alt="โลกคณิตศาสตร์ ป.1"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#A7D8F2] shrink-0"
          />
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#155272]">
              โลกคณิตศาสตร์ สสวท. ป.1
            </h2>
            <p className="thai-text text-xs sm:text-sm text-[#49728A]">
              4 เกาะสนุก • วัดความยาว • รูปเรขาคณิต • ตำแหน่งและอันดับ • ตัวเลข 21–100
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mathIslands.map(renderCard)}
        </div>
      </section>

      {/* Thai Adventure Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-3 bg-white/85 border-[3px] border-[#E7CEFA] rounded-3xl p-3 sm:p-4 shadow-sm">
          <img
            src={`${import.meta.env.BASE_URL}images/world_thai.jpg`}
            alt="โลกภาษาไทย ป.1"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#CFA9F2] shrink-0"
          />
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#512182]">
              โลกภาษาไทยหรรษา ป.1
            </h2>
            <p className="thai-text text-xs sm:text-sm text-[#6E4994]">
              2 เกาะใหญ่ • พยัญชนะ & อักษร 3 หมู่ • แนวข้อสอบภาษาไทยครบทั้ง 20 ชุด (200 ข้อ!)
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {thaiIslands.map(renderCard)}
        </div>
      </section>

      {/* Science Adventure Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-3 bg-white/85 border-[3px] border-[#A7E6BE] rounded-3xl p-3 sm:p-4 shadow-sm">
          <img
            src={`${import.meta.env.BASE_URL}images/world_science.jpg`}
            alt="โลกวิทยาศาสตร์ สสวท. ป.1"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#7BD09A] shrink-0"
          />
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#14532D]">
              โลกวิทยาศาสตร์ สสวท. ป.1
            </h2>
            <p className="thai-text text-xs sm:text-sm text-[#2E6B47]">
              2 เกาะใหญ่ (เล่ม 1–2) • ร่างกาย พืช-สัตว์ วัสดุ เสียง หิน ท้องฟ้า และดวงจันทร์
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scienceIslands.map(renderCard)}
        </div>
      </section>

      {/* Mini-Games Arcade Zone — directly accessible from Home! */}
      <section id="minigames-zone" className="scroll-mt-24 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#FFF3C4] via-[#FFE9EF] to-[#E3F5FF] border-[3px] border-[#F4CA64] rounded-3xl p-4 shadow-[0_6px_0_#E5B74B]">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-white rounded-2xl border-2 border-[#F4CA64] flex items-center justify-center text-3xl shrink-0 shadow-sm">
              🎮
            </div>
            <div>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#6A4000]">
                โซนมินิเกมหรรษา ({allMiniGames.length} เกม)
              </h2>
              <p className="thai-text text-xs sm:text-sm text-[#7A5520]">
                เล่นจบ 2 เกมขึ้นไป รับสติกเกอร์ “นักเล่นเกมสร้างสรรค์” ทันที! (ได้ +2 ⭐ ต่อเกม)
              </p>
            </div>
          </div>
          <span className="bg-white/95 border-2 border-[#F0C858] text-[#6A4700] font-display font-bold text-sm px-4 py-1.5 rounded-full">
            เล่นแล้ว {doneMiniCount} / {allMiniGames.length} เกม
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {allMiniGames.map((g) => {
            const cleared = progress.miniGamesCompleted.includes(g.id);
            return (
              <button
                key={g.id}
                onClick={() => onOpenMiniGame(g.id, g.islandId, g.title)}
                className="btn-candy bg-white border-[3px] rounded-[26px] p-4 text-left flex flex-col justify-between gap-2.5 shadow-[0_6px_0_#E3CFAF]"
                style={{ borderColor: cleared ? '#62C785' : g.border }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-13 h-13 rounded-2xl flex items-center justify-center text-3xl shrink-0 border-2 border-white shadow-sm"
                    style={{ background: g.bg }}
                  >
                    {g.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold text-[#7A6150]">{g.islandName}</span>
                    <h3 className="font-display font-bold text-base text-[#3B2A22] leading-snug">
                      {g.title}
                    </h3>
                    <p className="thai-text text-xs text-[#6B5346] mt-0.5 line-clamp-2">{g.desc}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1">
                  {cleared ? (
                    <span className="text-xs font-bold bg-[#DFF8E5] text-[#176132] px-2.5 py-1 rounded-full">
                      เล่นแล้ว ✓ (+2 ⭐)
                    </span>
                  ) : (
                    <span className="text-xs font-bold bg-[#FFF4CC] text-[#7A5200] px-2.5 py-1 rounded-full">
                      รับ +2 ⭐
                    </span>
                  )}
                  <span
                    className="inline-flex items-center gap-1 text-white font-display font-bold text-xs px-3 py-1.5 rounded-full"
                    style={{ background: g.accent }}
                  >
                    <Play className="w-3 h-3 fill-white" /> {cleared ? 'เล่นซ้ำ' : 'เล่นเลย'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick encouraging footer bar */}
      <div className="card-storybook p-4 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🎯</span>
          <div>
            <div className="font-display font-bold text-base text-[#3B2A22]">
              ตอบไปแล้วทั้งหมด {progress.totalAnswered} ข้อ • ถูก {progress.totalCorrect} ข้อ
            </div>
            <div className="thai-text text-xs text-[#7B6150]">
              สถิติต่อเนื่องสูงสุด {progress.bestStreak} ข้อรวด! บันทึกอัตโนมัติในเครื่องนี้
            </div>
          </div>
        </div>
        <button
          onClick={onOpenMock}
          className="btn-candy bg-[#55C77E] border-2 border-[#319C59] shadow-[0_4px_0_#267D47] text-white rounded-2xl px-5 py-2.5 font-display font-bold text-sm sm:text-base flex items-center gap-1.5"
        >
          <Play className="w-4 h-4 fill-white" /> ลองสุ่มสอบรวมเลย!
        </button>
      </div>
    </div>
  );
};
