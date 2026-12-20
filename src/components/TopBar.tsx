import React from 'react';
import { Home, Volume2, VolumeX, Music, Music2, ShieldCheck, Flame, Star, Sparkles } from 'lucide-react';
import type { AudioSettings } from '../types';

interface TopBarProps {
  totalStars: number;
  streak?: number;
  settings: AudioSettings;
  showHome?: boolean;
  onHome: () => void;
  onOpenStickers: () => void;
  onOpenParent: () => void;
  onToggleSetting: (key: keyof Pick<AudioSettings, 'sfxEnabled' | 'voiceEnabled' | 'musicEnabled' | 'autoRead'>) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  totalStars,
  streak = 0,
  settings,
  showHome = false,
  onHome,
  onOpenStickers,
  onOpenParent,
  onToggleSetting,
}) => {
  return (
    <header className="sticky top-0 z-40 px-3 sm:px-5 pt-2.5 pb-1.5">
      <div className="max-w-5xl mx-auto bg-white/92 backdrop-blur-md border-[3px] border-[#F0DEC0] shadow-[0_5px_0_#E6CFA9,0_10px_24px_rgba(90,60,30,0.08)] rounded-[24px] px-2.5 sm:px-4 py-2 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          {showHome && (
            <button
              onClick={onHome}
              aria-label="กลับหน้าหลัก"
              className="btn-candy bg-[#FFE694] hover:bg-[#FFDD6B] border-2 border-[#E7B73A] shadow-[0_3px_0_#CE9B1E] text-[#5B3D00] rounded-2xl px-3 py-2 flex items-center gap-1.5 font-display font-bold text-sm sm:text-base"
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">หน้าแรก</span>
            </button>
          )}
          <div className="flex items-center gap-1.5 bg-[#FFF4CC] border-2 border-[#F3CF65] rounded-2xl px-3 py-1.5">
            <Star className="w-5 h-5 text-[#F5A623] fill-[#FFD147]" />
            <span className="font-display font-bold text-[#6A4700] text-base sm:text-lg">{totalStars}</span>
          </div>
          {streak >= 2 && (
            <div className="flex items-center gap-1 bg-[#FFE6DF] border-2 border-[#FFA48E] rounded-2xl px-2.5 py-1.5 animate-pop-in">
              <Flame className="w-4 h-4 text-[#F05A3E] fill-[#FF8F6B]" />
              <span className="font-display font-bold text-[#A5311B] text-sm sm:text-base">{streak}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => onToggleSetting('voiceEnabled')}
            title="เปิด/ปิดเสียงอ่านโจทย์ภาษาไทย"
            className={`btn-candy rounded-2xl px-2.5 py-2 border-2 flex items-center gap-1 text-xs sm:text-sm font-bold ${
              settings.voiceEnabled
                ? 'bg-[#DDF4FF] border-[#78C7F2] shadow-[0_3px_0_#53A8DB] text-[#145577]'
                : 'bg-[#F3EFEA] border-[#D9CFC2] shadow-[0_3px_0_#C2B5A5] text-[#807368]'
            }`}
          >
            {settings.voiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            <span className="hidden md:inline">เสียงพูด</span>
          </button>

          <button
            onClick={() => onToggleSetting('musicEnabled')}
            title="เปิด/ปิดเพลงประกอบเบา ๆ"
            className={`btn-candy rounded-2xl px-2.5 py-2 border-2 flex items-center gap-1 text-xs sm:text-sm font-bold ${
              settings.musicEnabled
                ? 'bg-[#EBE0FF] border-[#B99AF5] shadow-[0_3px_0_#9472DE] text-[#452486]'
                : 'bg-[#F3EFEA] border-[#D9CFC2] shadow-[0_3px_0_#C2B5A5] text-[#807368]'
            }`}
          >
            {settings.musicEnabled ? <Music2 className="w-5 h-5" /> : <Music className="w-5 h-5" />}
            <span className="hidden md:inline">ดนตรี</span>
          </button>

          <button
            onClick={onOpenStickers}
            title="สมุดสติกเกอร์ของฉัน"
            className="btn-candy bg-[#FFE6EF] hover:bg-[#FFD6E6] border-2 border-[#F39BB9] shadow-[0_3px_0_#DC7699] text-[#7D1D41] rounded-2xl px-2.5 sm:px-3 py-2 flex items-center gap-1 text-xs sm:text-sm font-bold"
          >
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">สติกเกอร์</span>
          </button>

          <button
            onClick={onOpenParent}
            title="มุมผู้ปกครองและตั้งค่า"
            className="btn-candy bg-[#E5F7EA] hover:bg-[#D2F2DC] border-2 border-[#7ED09B] shadow-[0_3px_0_#52B073] text-[#1C5A34] rounded-2xl p-2 flex items-center"
          >
            <ShieldCheck className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
