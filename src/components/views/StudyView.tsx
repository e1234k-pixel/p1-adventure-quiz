import React from 'react';
import { ArrowLeft, Volume2 } from 'lucide-react';
import type { AudioSettings, IslandDef } from '../../types';
import { speakThai } from '../../audio/soundEngine';
import { InteractiveConsonantBoard } from '../games/InteractiveConsonantBoard';

export const StudyView: React.FC<{
  island: IslandDef;
  settings: AudioSettings;
  onBack: () => void;
}> = ({ island, settings, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 pb-12 space-y-5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <button
          onClick={onBack}
          className="btn-candy bg-white border-2 border-[#E4D4B8] shadow-[0_3px_0_#D1BC99] text-[#5C4639] rounded-2xl px-4 py-2 font-bold text-sm inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> กลับหน้าด่าน
        </button>
        <span className="bg-[#FFE694] text-[#664100] font-display font-bold text-sm px-4 py-1.5 rounded-full">
          📖 ห้องทบทวน • {island.shortName}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {island.studyCards.map((card) => (
          <div
            key={card.title}
            className="rounded-[28px] border-[3px] border-[#3B2A22]/15 p-5 shadow-[0_6px_0_rgba(80,55,30,0.1)] space-y-3"
            style={{ background: card.color }}
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#3B2A22] flex items-center gap-2">
                <span className="text-2xl">{card.emoji}</span>
                {card.title}
              </h3>
              <button
                onClick={() =>
                  speakThai(
                    card.speak || `${card.title} ${card.bullets.join(' ')}`,
                    settings,
                    true
                  )
                }
                aria-label="ฟังเสียงอ่าน"
                className="btn-candy bg-white border-2 border-[#3B2A22]/15 rounded-xl p-2 text-[#1A5A7A] shrink-0"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <ul className="space-y-2">
              {card.bullets.map((b, i) => (
                <li
                  key={i}
                  className="thai-text text-sm sm:text-base font-medium text-[#443126] bg-white/75 rounded-2xl px-3.5 py-2"
                >
                  • {b}
                </li>
              ))}
            </ul>
            {card.example && (
              <div className="bg-white border-2 border-dashed border-[#D9AE5B] rounded-2xl px-3.5 py-2 font-display font-bold text-sm text-[#6E4900] text-center">
                ตัวอย่าง: {card.example}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Interactive 44 consonant board directly inside Pre-K09 & T27 study rooms! */}
      {(island.id === 'prek09' || island.id === 't27p1') && (
        <div className="pt-2">
          <InteractiveConsonantBoard settings={settings} />
        </div>
      )}
    </div>
  );
};
