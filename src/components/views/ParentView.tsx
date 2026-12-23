import React, { useState } from 'react';
import { ArrowLeft, Volume2, RotateCcw, ShieldCheck } from 'lucide-react';
import type { AudioSettings, ProgressState } from '../../types';
import { ISLANDS } from '../../data/islands';
import { getThaiVoiceStatus, speakThai } from '../../audio/soundEngine';

interface ParentViewProps {
  progress: ProgressState;
  onBack: () => void;
  onUpdateSettings: (patch: Partial<AudioSettings>) => void;
  onResetAll: () => void;
}

export const ParentView: React.FC<ParentViewProps> = ({
  progress,
  onBack,
  onUpdateSettings,
  onResetAll,
}) => {
  // Kid-safe parent gate: simple sum
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState('');
  const [gateErr, setGateErr] = useState(false);
  const voiceStatus = getThaiVoiceStatus();

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto px-3 sm:px-5 pb-12">
        <div className="card-storybook p-6 text-center space-y-4">
          <div className="w-14 h-14 bg-[#E5F7EA] rounded-2xl mx-auto flex items-center justify-center text-[#1C5A34]">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="font-display font-bold text-xl text-[#3B2A22]">มุมผู้ปกครอง / คุณครู</h2>
          <p className="thai-text text-sm text-[#6B5346]">
            กรุณาตอบโจทย์สั้น ๆ เพื่อเข้าหน้าตั้งค่าและดูสถิติการเรียน:
          </p>
          <div className="font-display font-bold text-3xl text-[#1A5272] bg-[#F2FAFF] rounded-2xl py-3">
            15 + 7 = ?
          </div>
          <input
            type="number"
            inputMode="numeric"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setGateErr(false);
            }}
            placeholder="พิมพ์คำตอบ"
            className="w-full text-center font-display font-bold text-2xl border-[3px] border-[#E4D4B8] rounded-2xl py-2.5 bg-white focus:outline-none focus:border-[#5AB9EA]"
          />
          {gateErr && <p className="text-sm font-bold text-[#C93B2B]">ลองคิดใหม่อีกนิดนะคะ (คำตอบคือ 22)</p>}
          <div className="flex gap-2 justify-center">
            <button
              onClick={onBack}
              className="btn-candy bg-[#F3EFEA] border-2 border-[#D6CBBF] text-[#6B5346] rounded-2xl px-5 py-2.5 font-bold"
            >
              กลับ
            </button>
            <button
              onClick={() => {
                if (input.trim() === '22') setUnlocked(true);
                else setGateErr(true);
              }}
              className="btn-candy bg-[#55C77E] border-2 border-[#319C59] text-white rounded-2xl px-6 py-2.5 font-display font-bold"
            >
              เข้าสู่มุมผู้ปกครอง
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 pb-12 space-y-5">
      <button
        onClick={onBack}
        className="btn-candy bg-white border-2 border-[#E4D4B8] shadow-[0_3px_0_#D1BC99] text-[#5C4639] rounded-2xl px-4 py-2 font-bold text-sm inline-flex items-center gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" /> กลับหน้าหลัก
      </button>

      {/* Overview Stats */}
      <div className="card-storybook p-5 sm:p-6 space-y-4">
        <h1 className="font-display font-bold text-2xl text-[#1C5A34]">
          📊 สรุปผลการฝึกทำข้อสอบ ป.1
        </h1>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'ดาวสะสม', val: `${progress.totalStars} ⭐`, bg: '#FFF4CC' },
            { label: 'ตอบแล้วทั้งหมด', val: `${progress.totalAnswered} ข้อ`, bg: '#DDF4FF' },
            {
              label: 'ความแม่นยำ',
              val: `${progress.totalAnswered ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0}%`,
              bg: '#E3FBEA',
            },
            { label: 'สอบใหญ่ดีสุด', val: `${progress.mockBestPercent}%`, bg: '#FFE6EF' },
          ].map((c) => (
            <div key={c.label} className="rounded-2xl p-3.5 text-center" style={{ background: c.bg }}>
              <div className="text-xs font-bold text-[#6B5346]">{c.label}</div>
              <div className="font-display font-bold text-2xl text-[#3B2A22] mt-0.5">{c.val}</div>
            </div>
          ))}
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display font-bold text-base text-[#4A3327]">ความก้าวหน้าแต่ละบท (คณิต • ไทย • วิทย์ สสวท. ป.1)</h3>
          {ISLANDS.map((island) => {
            const done = island.stages.filter((st) => (progress.stageRecords[st.id]?.stars || 0) >= 1).length;
            const total = island.stages.length;
            const pct = Math.round((done / total) * 100);
            return (
              <div key={island.id} className="space-y-1">
                <div className="flex justify-between text-xs sm:text-sm font-bold text-[#3B2A22]">
                  <span>
                    {island.emoji} {island.pdfTitle}
                  </span>
                  <span>
                    {done}/{total} ด่าน ({pct}%)
                  </span>
                </div>
                <div className="h-3.5 bg-[#F2EBE0] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, background: island.theme.accent }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Audio & TTS Settings */}
      <div className="card-storybook p-5 sm:p-6 space-y-4">
        <h2 className="font-display font-bold text-xl text-[#3B2A22]">🔊 ตั้งค่าเสียงและระบบอ่านโจทย์</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { key: 'autoRead' as const, label: 'อ่านโจทย์อัตโนมัติทุกข้อ' },
            { key: 'voiceEnabled' as const, label: 'เสียงพูดภาษาไทย (TTS)' },
            { key: 'sfxEnabled' as const, label: 'เสียงเอฟเฟกต์ (ตอบถูก/ผิด)' },
            { key: 'musicEnabled' as const, label: 'ดนตรีประกอบเบา ๆ' },
          ].map((item) => {
            const on = progress.settings[item.key];
            return (
              <button
                key={item.key}
                onClick={() => onUpdateSettings({ [item.key]: !on })}
                className={`btn-candy rounded-2xl border-2 px-4 py-3 flex items-center justify-between font-bold text-sm ${
                  on
                    ? 'bg-[#E5FAEC] border-[#5AC47F] text-[#185E33]'
                    : 'bg-[#F5F1EB] border-[#DDD3C5] text-[#7A6B5D]'
                }`}
              >
                <span>{item.label}</span>
                <span>{on ? 'เปิด' : 'ปิด'}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-[#F5FBFF] border-2 border-[#CBE9FA] rounded-2xl p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs sm:text-sm text-[#1F5573]">
              <strong>สถานะเสียงอ่านภาษาไทย:</strong>{' '}
              {voiceStatus.embeddedCount > 0
                ? `พร้อมใช้งาน! ฝังไฟล์เสียงภาษาไทยในแอป ${voiceStatus.embeddedCount} คลิป (ใช้ได้ทุกเครื่อง แม้ไม่มีเสียงไทยในระบบ)`
                : voiceStatus.hasThaiVoice
                  ? `พร้อมใช้งาน (${voiceStatus.voiceName})`
                  : 'ไม่พบเสียง th-TH ในเบราว์เซอร์นี้'}
            </div>
            <button
              onClick={() => speakThai('สวัสดีจ้า ยินดีต้อนรับสู่เกาะผจญภัยความรู้ ป.1', progress.settings, true)}
              className="btn-candy bg-[#5AB9EA] text-white rounded-xl px-3.5 py-2 text-xs font-bold flex items-center gap-1"
            >
              <Volume2 className="w-4 h-4" /> ทดสอบเสียง
            </button>
          </div>
          <label className="flex items-center gap-3 text-xs sm:text-sm font-bold text-[#1F5573]">
            <span>ความเร็วการอ่าน: {progress.settings.speechRate.toFixed(2)}x</span>
            <input
              type="range"
              min="0.7"
              max="1.15"
              step="0.05"
              value={progress.settings.speechRate}
              onChange={(e) => onUpdateSettings({ speechRate: parseFloat(e.target.value) })}
              className="flex-1"
            />
          </label>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={() => {
              if (window.confirm('ต้องการล้างดาวและสถิติทั้งหมดในเครื่องนี้ใช่หรือไม่?')) {
                onResetAll();
                onBack();
              }
            }}
            className="btn-candy bg-[#FFEBE8] border-2 border-[#E8857A] text-[#9E2419] rounded-2xl px-4 py-2 font-bold text-xs sm:text-sm flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" /> ล้างข้อมูลเริ่มต้นใหม่
          </button>
        </div>
      </div>
    </div>
  );
};
