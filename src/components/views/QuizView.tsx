import React, { useEffect, useState } from 'react';
import { ArrowLeft, Volume2, Lightbulb, ArrowRight, Flame, Clock } from 'lucide-react';
import type { AudioSettings, QuizQuestion } from '../../types';
import {
  playCorrect,
  playWrong,
  playPop,
  speakThai,
  stopSpeaking,
  randomPraise,
  randomEncourage,
} from '../../audio/soundEngine';
import { Mascot } from '../Mascot';
import { ConfettiOverlay } from '../ConfettiOverlay';
import { VisualRenderer } from '../visuals/VisualRenderer';
import { ThaiPictureGlyph } from '../visuals/ThaiVisuals';
import { MiniShapeChoice } from '../visuals/GeometryVisuals';

const CHOICE_BADGES = ['ก', 'ข', 'ค', 'ง'];
const BADGE_COLORS = ['#FF8FAB', '#5AB9EA', '#6AD49B', '#FFB74D'];

interface QuizViewProps {
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
  settings: AudioSettings;
  timerSeconds?: number;
  onExit: () => void;
  onFinish: (score: number, maxStreak: number, wrongQuestions: QuizQuestion[]) => void;
  onStreakChange: (streak: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  title,
  subtitle,
  questions,
  settings,
  timerSeconds,
  onExit,
  onFinish,
  onStreakChange,
}) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [wrongQuestions, setWrongQuestions] = useState<QuizQuestion[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [feedbackBubble, setFeedbackBubble] = useState<string>('');
  const [confettiSeed, setConfettiSeed] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timerSeconds ?? 0);

  const q = questions[index];
  const answered = selected !== null;
  const isCorrect = answered && selected === q.answerIndex;
  const progressPct = Math.round(((index + (answered ? 1 : 0)) / questions.length) * 100);

  // Auto-read prompt on new question
  useEffect(() => {
    setSelected(null);
    setShowHint(false);
    setFeedbackBubble('');
    if (settings.autoRead && settings.voiceEnabled && q) {
      const t = window.setTimeout(() => {
        speakThai(q.speakPrompt || q.prompt, settings);
      }, 280);
      return () => {
        window.clearTimeout(t);
        stopSpeaking();
      };
    }
    return () => stopSpeaking();
  }, [index, q?.id, settings.autoRead, settings.voiceEnabled]);

  // Optional gentle timer for Mock Exam mode
  useEffect(() => {
    if (!timerSeconds) return;
    if (timeLeft <= 0) {
      onFinish(score, maxStreak, wrongQuestions);
      return;
    }
    const id = window.setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerSeconds, timeLeft, score, maxStreak, wrongQuestions, onFinish]);

  const handleChoose = (ci: number) => {
    if (answered) return;
    playPop(settings.sfxEnabled);
    setSelected(ci);
    if (ci === q.answerIndex) {
      const nextStreak = streak + 1;
      setScore((s) => s + 1);
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      onStreakChange(nextStreak);
      const praise = randomPraise();
      setFeedbackBubble(praise);
      playCorrect(settings.sfxEnabled, nextStreak);
      setConfettiSeed((x) => x + 1);
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 1400);
      speakThai(praise, settings);
    } else {
      setStreak(0);
      onStreakChange(0);
      setWrongQuestions((prev) => [...prev, q]);
      const enc = randomEncourage();
      setFeedbackBubble(enc);
      playWrong(settings.sfxEnabled);
      speakThai(enc, settings);
    }
  };

  const handleNext = () => {
    stopSpeaking();
    playPop(settings.sfxEnabled);
    if (index === questions.length - 1) {
      onFinish(score, maxStreak, wrongQuestions);
    } else {
      setIndex((i) => i + 1);
    }
  };

  const handleReadPrompt = () => {
    playPop(settings.sfxEnabled);
    speakThai(q.speakPrompt || q.prompt, settings, true);
  };

  const formatTime = (s: number) => {
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    return `${mm}:${ss.toString().padStart(2, '0')}`;
  };

  const hasPicChoices = q.choices.some((c) => Boolean(c.picKey));

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 pb-12 space-y-4">
      <ConfettiOverlay active={showConfetti} seed={confettiSeed} count={20} />

      {/* Quiz HUD row */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <button
          onClick={() => {
            stopSpeaking();
            onExit();
          }}
          className="btn-candy bg-white border-2 border-[#E4D4B8] shadow-[0_3px_0_#D1BC99] text-[#5C4639] rounded-2xl px-3.5 py-2 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> ออก
        </button>

        <div className="flex-1 min-w-[140px] max-w-sm">
          <div className="flex justify-between text-xs font-bold text-[#6B5346] mb-1 px-1">
            <span className="truncate">{title}</span>
            <span className="shrink-0 ml-2">
              ข้อ {index + 1}/{questions.length}
            </span>
          </div>
          <div className="h-4 bg-white border-2 border-[#E8D7BA] rounded-full overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FFD166] via-[#FF8FAB] to-[#6AD49B] transition-all duration-300"
              style={{ width: `${Math.max(6, progressPct)}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {timerSeconds !== undefined && (
            <div className={`flex items-center gap-1 rounded-2xl px-3 py-1.5 border-2 font-display font-bold text-sm ${
              timeLeft < 30
                ? 'bg-[#FFE5E2] border-[#E8665A] text-[#9E2419]'
                : 'bg-white border-[#E4D4B8] text-[#5C4639]'
            }`}>
              <Clock className="w-4 h-4" /> {formatTime(timeLeft)}
            </div>
          )}
          {streak >= 2 && (
            <div className="bg-[#FFE6DF] border-2 border-[#FFA48E] rounded-2xl px-2.5 py-1.5 flex items-center gap-1 font-display font-bold text-sm text-[#A5311B]">
              <Flame className="w-4 h-4 text-[#F05A3E] fill-[#FF8F6B]" /> {streak}
            </div>
          )}
        </div>
      </div>

      {/* Main Question Card */}
      <div
        key={q.id}
        className={`card-storybook p-4 sm:p-6 space-y-4 animate-pop-in ${
          answered && !isCorrect ? 'animate-wiggle-soft' : ''
        }`}
      >
        {/* Top badges & Listen button */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-[11px] font-bold bg-[#FFF3D6] text-[#8A5B00] px-3 py-1 rounded-full">
            {q.sourceRef || subtitle}
          </span>
          <div className="flex items-center gap-2">
            {q.hint && !answered && (
              <button
                onClick={() => {
                  setShowHint(true);
                  playPop(settings.sfxEnabled);
                  speakThai(q.hint!, settings, true);
                }}
                className="btn-candy bg-[#FFF4CC] border-2 border-[#E5B83E] shadow-[0_3px_0_#C9971F] text-[#664400] rounded-2xl px-3 py-1.5 text-xs sm:text-sm font-bold flex items-center gap-1"
              >
                <Lightbulb className="w-4 h-4" /> คำใบ้
              </button>
            )}
            <button
              onClick={handleReadPrompt}
              className="btn-candy bg-[#DDF4FF] hover:bg-[#CBEBFF] border-2 border-[#78C7F2] shadow-[0_3px_0_#53A8DB] text-[#145577] rounded-2xl px-3.5 py-1.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
            >
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" /> ฟังโจทย์
            </button>
          </div>
        </div>

        {/* Prompt */}
        <h2 className="thai-big font-display font-bold text-xl sm:text-2xl text-[#3B2A22] leading-relaxed">
          {q.prompt}
        </h2>

        {/* Optional hint */}
        {showHint && q.hint && (
          <div className="bg-[#FFF9DC] border-2 border-dashed border-[#E6B83C] rounded-2xl px-4 py-2.5 thai-text text-sm font-semibold text-[#6F4B00] animate-pop-in">
            💡 คำใบ้จากน้องมะลิ: {q.hint}
          </div>
        )}

        {/* Visual stimulus */}
        {q.visual && <VisualRenderer visual={q.visual} />}

        {/* Answer choices grid */}
        <div
          className={`grid gap-3 pt-1 ${
            hasPicChoices || q.choices.length === 4 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
          }`}
        >
          {q.choices.map((ch, ci) => {
            const isPicked = selected === ci;
            const isRight = ci === q.answerIndex;
            let stateClass = '';
            if (answered) {
              if (isRight) stateClass = 'choice-correct';
              else if (isPicked && !isRight) stateClass = 'choice-wrong';
              else stateClass = 'choice-dim';
            }
            const canSpeakChoice = q.readChoices !== false;
            return (
              <div key={ci} className="relative flex">
                <button
                  disabled={answered}
                  onClick={() => handleChoose(ci)}
                  className={`choice-btn w-full p-3 sm:p-4 flex ${
                    ch.picKey || ch.shapeSpec ? 'flex-col justify-center gap-2 min-h-[124px]' : 'flex-row items-center gap-3 text-left'
                  } ${stateClass}`}
                >
                  <span
                    className="w-9 h-9 rounded-full font-display font-bold text-white text-base flex items-center justify-center shrink-0 shadow-sm"
                    style={{
                      background: answered && isRight ? '#2E9F5B' : answered && isPicked ? '#D9534F' : BADGE_COLORS[ci % 4],
                    }}
                  >
                    {CHOICE_BADGES[ci]}
                  </span>
                  {ch.picKey && <ThaiPictureGlyph picKey={ch.picKey} size={62} />}
                  {ch.shapeSpec && (
                    <MiniShapeChoice
                      shape={ch.shapeSpec.shape}
                      color={ch.shapeSpec.color}
                      size={ch.shapeSpec.size}
                    />
                  )}
                  <span
                    className={`thai-text font-display font-bold text-[#3B2A22] ${
                      ch.picKey || ch.shapeSpec ? 'text-sm sm:text-base text-center' : 'text-base sm:text-lg flex-1'
                    }`}
                  >
                    {ch.label}
                  </span>
                </button>
                {canSpeakChoice && !answered && (
                  <button
                    type="button"
                    aria-label={`ฟังตัวเลือก ${CHOICE_BADGES[ci]}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      speakThai(ch.speak || ch.label, settings, true);
                    }}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[#F5FBFF] hover:bg-[#DDF4FF] border border-[#C6E4F7] flex items-center justify-center text-[#2B82B0]"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Feedback & Explanation banner */}
        {answered && (
          <div
            className={`rounded-3xl border-[3px] p-4 flex flex-col sm:flex-row items-center gap-3.5 animate-pop-in ${
              isCorrect
                ? 'bg-[#E5FAEC] border-[#5AC47F]'
                : 'bg-[#FFF0EE] border-[#F08E85]'
            }`}
          >
            <Mascot mood={isCorrect ? 'cheer' : 'think'} size="sm" animate={false} />
            <div className="flex-1 text-center sm:text-left">
              <div
                className={`font-display font-bold text-lg sm:text-xl ${
                  isCorrect ? 'text-[#186435]' : 'text-[#962D24]'
                }`}
              >
                {isCorrect ? '🎉 ' : '💛 '}
                {feedbackBubble}
              </div>
              <p className="thai-text text-sm sm:text-base font-medium text-[#3B2A22] mt-1">
                {q.explanation}
              </p>
            </div>
            <button
              onClick={handleNext}
              className="btn-candy bg-[#5AB9EA] hover:bg-[#49ACE0] border-2 border-[#3090C4] shadow-[0_5px_0_#2073A1] text-white rounded-2xl px-6 py-3 font-display font-bold text-base sm:text-lg flex items-center gap-1.5 shrink-0"
            >
              {index === questions.length - 1 ? 'ดูคะแนนเลย!' : 'ข้อต่อไป'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
