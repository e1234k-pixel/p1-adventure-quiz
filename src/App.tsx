import React, { useEffect, useState } from 'react';
import type { AppView, AudioSettings, IslandId, MiniGameType, ProgressState, QuizQuestion, StageDef } from './types';
import { getIsland, buildMockExam, shuffle } from './data/islands';
import { loadProgress, saveProgress, resetProgress } from './data/storage';
import { evaluateNewStickers, STICKERS } from './data/stickers';
import { playPop, playStickerUnlock, setBgmPlaying, speakThai, unlockAudio } from './audio/soundEngine';
import { TopBar } from './components/TopBar';
import { HomeView } from './components/views/HomeView';
import { IslandView } from './components/views/IslandView';
import { StudyView } from './components/views/StudyView';
import { QuizView } from './components/views/QuizView';
import { ResultView } from './components/views/ResultView';
import { MockExamSetupView } from './components/views/MockExamSetupView';
import { StickerAlbumView } from './components/views/StickerAlbumView';
import { ParentView } from './components/views/ParentView';
import { InteractivePaintboxGame } from './components/games/InteractivePaintboxGame';
import { InteractivePatternBuilder } from './components/games/InteractivePatternBuilder';
import { InteractiveShapeCanvas } from './components/games/InteractiveShapeCanvas';
import { InteractiveCabinetGame } from './components/games/InteractiveCabinetGame';
import { InteractiveHundredSlice } from './components/games/InteractiveHundredSlice';
import { InteractiveBasketSort } from './components/games/InteractiveBasketSort';
import { InteractiveConsonantBoard } from './components/games/InteractiveConsonantBoard';
import { InteractiveSinkFloat } from './components/games/InteractiveSinkFloat';
import { InteractiveMaterialSort } from './components/games/InteractiveMaterialSort';

function calcStars(score: number, total: number): number {
  if (total === 0) return 0;
  const pct = (score / total) * 100;
  if (pct >= 80) return 3;
  if (pct >= 50) return 2;
  if (score > 0) return 1;
  return 0;
}

export function App() {
  const [progress, setProgress] = useState<ProgressState>(() => {
    const loaded = loadProgress();
    const missed = evaluateNewStickers(loaded);
    if (missed.length > 0) {
      return { ...loaded, unlockedStickers: [...loaded.unlockedStickers, ...missed] };
    }
    return loaded;
  });
  const [view, setView] = useState<AppView>({ name: 'home' });
  const [liveStreak, setLiveStreak] = useState(0);
  const [rewardToast, setRewardToast] = useState<{ text: string; stickerNames: string[] } | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    setBgmPlaying(progress.settings.musicEnabled);
    return () => setBgmPlaying(false);
  }, [progress.settings.musicEnabled]);

  useEffect(() => {
    const onFirstTouch = () => unlockAudio();
    window.addEventListener('pointerdown', onFirstTouch, { once: true, passive: true });
    return () => window.removeEventListener('pointerdown', onFirstTouch);
  }, []);

  const updateSettings = (patch: Partial<AudioSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const toggleSetting = (
    key: keyof Pick<AudioSettings, 'sfxEnabled' | 'voiceEnabled' | 'musicEnabled' | 'autoRead'>
  ) => {
    playPop(progress.settings.sfxEnabled);
    updateSettings({ [key]: !progress.settings[key] });
  };

  const startStage = (stage: StageDef) => {
    playPop(progress.settings.sfxEnabled);
    const island = getIsland(stage.islandId);
    // Keep sequential order for sets 1..20 or shuffle math/general sets lightly?
    // Keeping original worksheet order helps kids follow along with PDFs if desired!
    setLiveStreak(0);
    setView({
      name: 'quiz',
      title: stage.title,
      subtitle: island?.shortName || '',
      questions: stage.questions,
      stageId: stage.id,
      islandId: stage.islandId,
    });
  };

  const handleFinishQuiz = (
    score: number,
    maxStreak: number,
    wrongQuestions: QuizQuestion[],
    meta: { stageId: string; title: string; total: number; islandId?: IslandId; isMock?: boolean }
  ) => {
    const starsEarned = calcStars(score, meta.total);
    let newlyUnlocked: string[] = [];

    setProgress((prev) => {
      const next: ProgressState = {
        ...prev,
        bestStreak: Math.max(prev.bestStreak, maxStreak),
        totalAnswered: prev.totalAnswered + meta.total,
        totalCorrect: prev.totalCorrect + score,
        stageRecords: { ...prev.stageRecords },
        unlockedStickers: [...prev.unlockedStickers],
      };

      if (meta.isMock) {
        const pct = Math.round((score / meta.total) * 100);
        next.mockExamsTaken += 1;
        next.mockBestPercent = Math.max(next.mockBestPercent, pct);
        next.totalStars += starsEarned;
      } else {
        const old = prev.stageRecords[meta.stageId];
        const prevStars = old?.stars || 0;
        const deltaStars = Math.max(0, starsEarned - prevStars);
        next.totalStars += deltaStars;
        next.stageRecords[meta.stageId] = {
          bestScore: Math.max(old?.bestScore || 0, score),
          total: meta.total,
          stars: Math.max(prevStars, starsEarned),
          plays: (old?.plays || 0) + 1,
          lastPlayedAt: new Date().toISOString(),
        };
      }

      newlyUnlocked = evaluateNewStickers(next);
      next.unlockedStickers = [...next.unlockedStickers, ...newlyUnlocked];
      return next;
    });

    const island = meta.islandId ? getIsland(meta.islandId) : undefined;
    let nextStage: StageDef | undefined;
    if (island && !meta.isMock) {
      const idx = island.stages.findIndex((s) => s.id === meta.stageId);
      if (idx >= 0 && idx < island.stages.length - 1) {
        nextStage = island.stages[idx + 1];
      }
    }

    setLiveStreak(0);
    setView({
      name: 'result',
      title: meta.title,
      score,
      total: meta.total,
      starsEarned,
      maxStreak,
      wrongQuestions,
      islandId: meta.islandId,
      stageId: meta.stageId,
      isMock: meta.isMock,
      newlyUnlocked,
      nextStage,
    });
  };

  const handleCompleteMiniGame = (gameId: MiniGameType) => {
    if (progress.miniGamesCompleted.includes(gameId)) return;
    const next: ProgressState = {
      ...progress,
      totalStars: progress.totalStars + 2,
      miniGamesCompleted: [...progress.miniGamesCompleted, gameId],
      unlockedStickers: [...progress.unlockedStickers],
    };
    const unlocked = evaluateNewStickers(next);
    next.unlockedStickers = [...next.unlockedStickers, ...unlocked];
    setProgress(next);

    const stickerNames = STICKERS.filter((s) => unlocked.includes(s.id)).map((s) => `${s.emoji} ${s.title}`);
    if (unlocked.length > 0) {
      playStickerUnlock(progress.settings.sfxEnabled);
    }
    setRewardToast({
      text: 'จบมินิเกมแล้ว! รับ +2 ⭐',
      stickerNames,
    });
    window.setTimeout(() => setRewardToast(null), 4800);
  };

  const goHome = () => {
    playPop(progress.settings.sfxEnabled);
    setLiveStreak(0);
    setView({ name: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openIsland = (id: IslandId) => {
    playPop(progress.settings.sfxEnabled);
    setView({ name: 'island', islandId: id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh relative overflow-x-hidden bg-gradient-to-b from-[#EAF8FF] via-[#FFF8EB] to-[#FFF2DC]">
      {/* Decorative soft background clouds */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden -z-0 opacity-70">
        <div className="animate-float-cloud absolute top-20 left-6 w-28 h-10 bg-white/80 rounded-full blur-[1px]" />
        <div className="animate-float-cloud absolute top-40 right-10 w-36 h-12 bg-white/75 rounded-full blur-[1px]" style={{ animationDelay: '-4s' }} />
        <div className="animate-sparkle absolute bottom-24 left-12 text-2xl text-[#FFD166]">✦</div>
        <div className="animate-sparkle absolute bottom-32 right-16 text-xl text-[#FF8FAB]" style={{ animationDelay: '-1.1s' }}>✦</div>
      </div>

      <div className="relative z-10">
        <TopBar
          totalStars={progress.totalStars}
          streak={liveStreak}
          settings={progress.settings}
          showHome={view.name !== 'home'}
          onHome={goHome}
          onOpenStickers={() => {
            playPop(progress.settings.sfxEnabled);
            setView({ name: 'stickers' });
          }}
          onOpenParent={() => {
            playPop(progress.settings.sfxEnabled);
            setView({ name: 'parent' });
          }}
          onToggleSetting={toggleSetting}
        />

        <main className="pt-2 sm:pt-3">
          {view.name === 'home' && (
            <HomeView
              progress={progress}
              onSelectIsland={openIsland}
              onOpenMiniGame={(game, islandId, title) => {
                playPop(progress.settings.sfxEnabled);
                setView({ name: 'minigame', game, islandId, title });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenMock={() => {
                playPop(progress.settings.sfxEnabled);
                setView({ name: 'mock-setup' });
              }}
              onOpenStickers={() => {
                playPop(progress.settings.sfxEnabled);
                setView({ name: 'stickers' });
              }}
              onTapMascot={() => {
                playPop(progress.settings.sfxEnabled);
                speakThai('สวัสดีจ้า น้องมะลิเป็นกำลังใจให้นะ มาเลือกเกาะสนุก ๆ เล่นกันเถอะ!', progress.settings, true);
              }}
            />
          )}

          {view.name === 'island' && (() => {
            const island = getIsland(view.islandId);
            if (!island) return null;
            return (
              <IslandView
                island={island}
                progress={progress}
                onBack={goHome}
                onOpenStudy={() => {
                  playPop(progress.settings.sfxEnabled);
                  setView({ name: 'study', islandId: island.id });
                }}
                onStartStage={startStage}
                onOpenMiniGame={(game, title) => {
                  playPop(progress.settings.sfxEnabled);
                  setView({ name: 'minigame', game, islandId: island.id, title });
                }}
              />
            );
          })()}

          {view.name === 'study' && (() => {
            const island = getIsland(view.islandId);
            if (!island) return null;
            return (
              <StudyView
                island={island}
                settings={progress.settings}
                onBack={() => openIsland(island.id)}
              />
            );
          })()}

          {view.name === 'quiz' && (
            <QuizView
              title={view.title}
              subtitle={view.subtitle}
              questions={view.questions}
              settings={progress.settings}
              timerSeconds={view.timerSeconds}
              onExit={() => (view.islandId ? openIsland(view.islandId) : goHome())}
              onStreakChange={setLiveStreak}
              onFinish={(score, maxStreak, wrongQuestions) =>
                handleFinishQuiz(score, maxStreak, wrongQuestions, {
                  stageId: view.stageId,
                  title: view.title,
                  total: view.questions.length,
                  islandId: view.islandId,
                  isMock: view.isMock,
                })
              }
            />
          )}

          {view.name === 'result' && (
            <ResultView
              title={view.title}
              score={view.score}
              total={view.total}
              starsEarned={view.starsEarned}
              maxStreak={view.maxStreak}
              wrongQuestions={view.wrongQuestions}
              newlyUnlocked={view.newlyUnlocked}
              nextStage={view.nextStage}
              settings={progress.settings}
              onRetryAll={() => {
                if (view.isMock) {
                  setView({ name: 'mock-setup' });
                } else if (view.islandId) {
                  const st = getIsland(view.islandId)?.stages.find((s) => s.id === view.stageId);
                  if (st) startStage(st);
                  else openIsland(view.islandId);
                } else {
                  goHome();
                }
              }}
              onRetryWrong={() => {
                playPop(progress.settings.sfxEnabled);
                setLiveStreak(0);
                setView({
                  name: 'quiz',
                  title: `ทบทวนข้อที่พลาด • ${view.title}`,
                  subtitle: 'ลองอีกครั้งนะคนเก่ง',
                  questions: shuffle(view.wrongQuestions),
                  stageId: view.stageId,
                  islandId: view.islandId,
                  isMock: false,
                });
              }}
              onNextStage={view.nextStage ? () => startStage(view.nextStage!) : undefined}
              onBackHomeOrIsland={() => (view.islandId ? openIsland(view.islandId) : goHome())}
            />
          )}

          {view.name === 'minigame' && (
            <>
              {view.game === 'paintbox-m39' && (
                <InteractivePaintboxGame
                  settings={progress.settings}
                  onComplete={() => handleCompleteMiniGame('paintbox-m39')}
                  onBack={() => openIsland(view.islandId)}
                />
              )}
              {view.game === 'pattern-builder-m51' && (
                <InteractivePatternBuilder
                  settings={progress.settings}
                  onComplete={() => handleCompleteMiniGame('pattern-builder-m51')}
                  onBack={() => openIsland(view.islandId)}
                />
              )}
              {view.game === 'shape-canvas-m51' && (
                <InteractiveShapeCanvas
                  settings={progress.settings}
                  onComplete={() => handleCompleteMiniGame('shape-canvas-m51')}
                  onBack={() => openIsland(view.islandId)}
                />
              )}
              {view.game === 'cabinet-tap-m59' && (
                <InteractiveCabinetGame
                  settings={progress.settings}
                  onComplete={() => handleCompleteMiniGame('cabinet-tap-m59')}
                  onBack={() => openIsland(view.islandId)}
                />
              )}
              {view.game === 'hundred-slice-m60' && (
                <InteractiveHundredSlice
                  settings={progress.settings}
                  onComplete={() => handleCompleteMiniGame('hundred-slice-m60')}
                  onBack={() => openIsland(view.islandId)}
                />
              )}
              {view.game === 'basket-sort-prek09' && (
                <InteractiveBasketSort
                  settings={progress.settings}
                  onComplete={() => handleCompleteMiniGame('basket-sort-prek09')}
                  onBack={() => openIsland(view.islandId)}
                />
              )}
              {view.game === 'consonant-board-prek09' && (
                <InteractiveConsonantBoard
                  settings={progress.settings}
                  onComplete={() => handleCompleteMiniGame('consonant-board-prek09')}
                  onBack={() => openIsland(view.islandId)}
                />
              )}
              {view.game === 'sink-float-sci1' && (
                <InteractiveSinkFloat
                  settings={progress.settings}
                  onComplete={() => handleCompleteMiniGame('sink-float-sci1')}
                  onBack={() => openIsland(view.islandId)}
                />
              )}
              {view.game === 'material-sort-sci2' && (
                <InteractiveMaterialSort
                  settings={progress.settings}
                  onComplete={() => handleCompleteMiniGame('material-sort-sci2')}
                  onBack={() => openIsland(view.islandId)}
                />
              )}
            </>
          )}

          {view.name === 'mock-setup' && (
            <MockExamSetupView
              onBack={goHome}
              onStart={(subject, count, useTimer) => {
                playPop(progress.settings.sfxEnabled);
                const qs = buildMockExam(subject, count);
                const subjLabel =
                  subject === 'all'
                    ? 'รวมทุกวิชา'
                    : subject === 'math'
                      ? 'คณิตศาสตร์'
                      : subject === 'thai'
                        ? 'ภาษาไทย'
                        : 'วิทยาศาสตร์';
                setLiveStreak(0);
                setView({
                  name: 'quiz',
                  title: `สนามสอบใหญ่ (${subjLabel})`,
                  subtitle: `${count} ข้อ`,
                  questions: qs,
                  stageId: `mock-${subject}-${count}`,
                  isMock: true,
                  timerSeconds: useTimer ? count * 60 : undefined,
                });
              }}
            />
          )}

          {view.name === 'stickers' && (
            <StickerAlbumView
              progress={progress}
              onBack={goHome}
              onGoMiniGames={() => {
                playPop(progress.settings.sfxEnabled);
                setView({ name: 'home' });
                window.setTimeout(() => {
                  document.getElementById('minigames-zone')?.scrollIntoView({ behavior: 'smooth' });
                }, 80);
              }}
            />
          )}

          {view.name === 'parent' && (
            <ParentView
              progress={progress}
              onBack={goHome}
              onUpdateSettings={updateSettings}
              onResetAll={() => setProgress(resetProgress())}
            />
          )}
        </main>
      </div>

      {/* Reward & Sticker Unlock Toast for Mini-Games */}
      {rewardToast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[120] px-4 w-full max-w-md pointer-events-none">
          <div className="pointer-events-auto bg-[#FFF9E6] border-[3px] border-[#EAB330] shadow-[0_8px_0_#C8901D,0_14px_30px_rgba(60,40,10,0.2)] rounded-3xl px-5 py-3.5 text-center animate-pop-in">
            <div className="font-display font-bold text-lg text-[#6A4000]">
              🎉 {rewardToast.text}
            </div>
            {rewardToast.stickerNames.length > 0 && (
              <div className="mt-1 flex flex-wrap justify-center gap-1.5">
                <span className="thai-text text-xs font-bold text-[#8C2047] bg-[#FFE3EC] px-2.5 py-1 rounded-full">
                  ปลดล็อกสติกเกอร์ใหม่: {rewardToast.stickerNames.join(' • ')}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
