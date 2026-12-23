import React, { useState } from 'react';
import { ArrowLeft, Trophy, Clock, Play } from 'lucide-react';
import { Mascot } from '../Mascot';

interface MockExamSetupViewProps {
  onBack: () => void;
  onStart: (subject: 'all' | 'math' | 'thai' | 'science', count: number, useTimer: boolean) => void;
}

export const MockExamSetupView: React.FC<MockExamSetupViewProps> = ({ onBack, onStart }) => {
  const [subject, setSubject] = useState<'all' | 'math' | 'thai' | 'science'>('all');
  const [count, setCount] = useState<number>(10);
  const [useTimer, setUseTimer] = useState<boolean>(false);

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-5 pb-12 space-y-4">
      <button
        onClick={onBack}
        className="btn-candy bg-white border-2 border-[#E4D4B8] shadow-[0_3px_0_#D1BC99] text-[#5C4639] rounded-2xl px-4 py-2 font-bold text-sm inline-flex items-center gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" /> กลับหน้าหลัก
      </button>

      <div className="card-storybook p-6 sm:p-7 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-[#FFE694] text-[#664100] font-display font-bold text-sm px-4 py-1 rounded-full">
            <Trophy className="w-4 h-4" /> สนามสอบใหญ่ ป.1
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#3B2A22]">
            สุ่มข้อสอบรวมเตรียมความพร้อม!
          </h1>
          <Mascot
            mood="happy"
            size="sm"
            bubble="เลือกวิชาและจำนวนข้อ แล้วไปลุยกันเลย!"
            className="justify-center pt-1"
          />
        </div>

        {/* Subject */}
        <div className="space-y-2">
          <label className="font-display font-bold text-base text-[#4A3327] block">1. เลือกวิชา</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { id: 'all', label: 'รวมทุกวิชา', emoji: '🌈' },
              { id: 'math', label: 'คณิตศาสตร์', emoji: '📐' },
              { id: 'thai', label: 'ภาษาไทย', emoji: '📚' },
              { id: 'science', label: 'วิทยาศาสตร์', emoji: '🔬' },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setSubject(s.id as any)}
                className={`btn-candy rounded-2xl border-[3px] p-3 flex flex-col items-center gap-1 ${
                  subject === s.id
                    ? 'bg-[#FFE694] border-[#E0A11B] shadow-[0_5px_0_#C8890D] text-[#5D3C00]'
                    : 'bg-white border-[#ECE0C9] shadow-[0_4px_0_#DFCEB2] text-[#5C4639]'
                }`}
              >
                <span className="text-3xl">{s.emoji}</span>
                <span className="font-display font-bold text-sm sm:text-base">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <div className="space-y-2">
          <label className="font-display font-bold text-base text-[#4A3327] block">2. เลือกจำนวนข้อ</label>
          <div className="grid grid-cols-3 gap-2.5">
            {[10, 15, 20].map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                className={`btn-candy rounded-2xl border-[3px] py-3 font-display font-bold text-xl ${
                  count === n
                    ? 'bg-[#DDF4FF] border-[#5AB9EA] shadow-[0_5px_0_#3494C7] text-[#145173]'
                    : 'bg-white border-[#ECE0C9] shadow-[0_4px_0_#DFCEB2] text-[#5C4639]'
                }`}
              >
                {n} ข้อ
              </button>
            ))}
          </div>
        </div>

        {/* Optional timer */}
        <button
          onClick={() => setUseTimer((v) => !v)}
          className={`btn-candy w-full rounded-2xl border-[3px] p-3.5 flex items-center justify-between ${
            useTimer
              ? 'bg-[#E5FAEC] border-[#5AC47F] text-[#175E34]'
              : 'bg-[#FAF5EB] border-[#E8DAC2] text-[#6B5346]'
          }`}
        >
          <span className="flex items-center gap-2 font-display font-bold text-base">
            <Clock className="w-5 h-5" /> จับเวลาฝึกทำข้อสอบเบา ๆ ({count} นาที)
          </span>
          <span className="font-bold text-xs px-3 py-1 rounded-full bg-white border border-black/10">
            {useTimer ? 'เปิดอยู่' : 'ปิดอยู่ (ไม่รีบ)'}
          </span>
        </button>

        <button
          onClick={() => onStart(subject, count, useTimer)}
          className="btn-candy w-full bg-[#FF7C6E] hover:bg-[#FF6857] border-2 border-[#D95244] shadow-[0_6px_0_#B83B2E] text-white rounded-2xl py-4 font-display font-bold text-xl flex items-center justify-center gap-2"
        >
          <Play className="w-6 h-6 fill-white" /> เริ่มสอบเลย!
        </button>
      </div>
    </div>
  );
};
