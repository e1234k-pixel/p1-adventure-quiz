import type { StickerDef } from '../types';

export const STICKERS: StickerDef[] = [
  {
    id: 'first-step',
    title: 'นักผจญภัยมือใหม่',
    desc: 'เล่นจบด่านแรกสำเร็จ!',
    emoji: '🌱',
    color: '#DFF7E5',
    condition: (p) => Object.keys(p.stageRecords).length >= 1,
  },
  {
    id: 'star-10',
    title: 'ดาวน้อยส่องแสง',
    desc: 'สะสมดาวครบ 10 ดวง',
    emoji: '⭐',
    color: '#FFF0B8',
    condition: (p) => p.totalStars >= 10,
  },
  {
    id: 'star-30',
    title: 'นักล่าดาวตัวจิ๋ว',
    desc: 'สะสมดาวครบ 30 ดวง',
    emoji: '🌟',
    color: '#FFE694',
    condition: (p) => p.totalStars >= 30,
  },
  {
    id: 'star-60',
    title: 'เจ้าชาย/เจ้าหญิงดวงดาว',
    desc: 'สะสมดาวครบ 60 ดวง',
    emoji: '👑',
    color: '#FFD97D',
    condition: (p) => p.totalStars >= 60,
  },
  {
    id: 'streak-5',
    title: 'ไฟแรงตอบรวด 5 ข้อ',
    desc: 'ตอบถูกติดต่อกัน 5 ข้อ',
    emoji: '🔥',
    color: '#FFE1D6',
    condition: (p) => p.bestStreak >= 5,
  },
  {
    id: 'streak-10',
    title: 'อัจฉริยะ 10 ข้อรวด!',
    desc: 'ตอบถูกติดต่อกัน 10 ข้อ',
    emoji: '🚀',
    color: '#FFD6E0',
    condition: (p) => p.bestStreak >= 10,
  },
  {
    id: 'm39-hero',
    title: 'จอมวัดความยาว',
    desc: 'ผ่านด่านการวัดความยาวอย่างน้อย 3 ด่าน',
    emoji: '📏',
    color: '#D9F2FF',
    condition: (p) =>
      Object.entries(p.stageRecords).filter(([k, v]) => k.startsWith('m39-') && v.stars >= 1).length >= 3,
  },
  {
    id: 'm51-hero',
    title: 'ศิลปินรูปเรขาคณิต',
    desc: 'ผ่านด่านรูปเรขาคณิตอย่างน้อย 3 ด่าน',
    emoji: '🔷',
    color: '#EBE0FF',
    condition: (p) =>
      Object.entries(p.stageRecords).filter(([k, v]) => k.startsWith('m51-') && v.stars >= 1).length >= 3,
  },
  {
    id: 'm59-hero',
    title: 'แชมป์เหรียญทองตำแหน่ง',
    desc: 'ผ่านด่านตำแหน่งและอันดับที่อย่างน้อย 3 ด่าน',
    emoji: '🏅',
    color: '#FFF0B8',
    condition: (p) =>
      Object.entries(p.stageRecords).filter(([k, v]) => k.startsWith('m59-') && v.stars >= 1).length >= 3,
  },
  {
    id: 'm60-hero',
    title: 'เจ้าแห่งตัวเลข 100',
    desc: 'ผ่านด่านจำนวนนับ 21-100 อย่างน้อย 3 ด่าน',
    emoji: '🔢',
    color: '#DFF7E5',
    condition: (p) =>
      Object.entries(p.stageRecords).filter(([k, v]) => k.startsWith('m60-') && v.stars >= 1).length >= 3,
  },
  {
    id: 'prek09-hero',
    title: 'เซียนไตรยางศ์',
    desc: 'ผ่านด่านพยัญชนะและอักษร 3 หมู่อย่างน้อย 2 ด่าน',
    emoji: '🧺',
    color: '#FFE3EC',
    condition: (p) =>
      Object.entries(p.stageRecords).filter(([k, v]) => k.startsWith('prek09-') && v.stars >= 1).length >= 2,
  },
  {
    id: 't27-hero',
    title: 'ยอดนักอ่านภาษาไทย',
    desc: 'ผ่านแนวข้อสอบภาษาไทย ป.1 อย่างน้อย 5 ชุด',
    emoji: '📚',
    color: '#F3E5FF',
    condition: (p) =>
      Object.entries(p.stageRecords).filter(([k, v]) => k.startsWith('t27-') && v.stars >= 1).length >= 5,
  },
  {
    id: 'mock-first',
    title: 'พิชิตสนามสอบใหญ่',
    desc: 'ลองทำสนามสอบใหญ่ ป.1 สำเร็จ 1 ครั้ง',
    emoji: '🎓',
    color: '#D9F2FF',
    condition: (p) => p.mockExamsTaken >= 1,
  },
  {
    id: 'mock-80',
    title: 'เกรดเอสุดปัง!',
    desc: 'ได้คะแนนสนามสอบใหญ่ 80% ขึ้นไป',
    emoji: '🏆',
    color: '#FFE694',
    condition: (p) => p.mockBestPercent >= 80,
  },
  {
    id: 'minigame-fan',
    title: 'นักเล่นเกมสร้างสรรค์',
    desc: 'เล่นมินิเกมจบอย่างน้อย 2 เกม',
    emoji: '🎮',
    color: '#D9F2FF',
    condition: (p) => p.miniGamesCompleted.length >= 2,
  },
  {
    id: 'sci1-hero',
    title: 'นักวิทย์น้อยสำรวจป่า',
    desc: 'ผ่านด่านวิทย์ ป.1 เล่ม 1 อย่างน้อย 2 ด่าน',
    emoji: '🌻',
    color: '#DFF7E5',
    condition: (p) =>
      Object.entries(p.stageRecords).filter(([k, v]) => k.startsWith('sci1-') && v.stars >= 1).length >= 2,
  },
  {
    id: 'sci2-hero',
    title: 'นักดาราศาสตร์ตัวจิ๋ว',
    desc: 'ผ่านด่านวิทย์ ป.1 เล่ม 2 อย่างน้อย 2 ด่าน',
    emoji: '🌙',
    color: '#E3ECFF',
    condition: (p) =>
      Object.entries(p.stageRecords).filter(([k, v]) => k.startsWith('sci2-') && v.stars >= 1).length >= 2,
  },
  {
    id: 'all-islands',
    title: 'ฮีโร่เกาะความรู้ ป.1',
    desc: 'ได้ดาวครบทั้ง 8 เกาะ!',
    emoji: '🌈',
    color: '#FFE8F0',
    condition: (p) => {
      const prefixes = ['m39-', 'm51-', 'm59-', 'm60-', 'prek09-', 't27-', 'sci1-', 'sci2-'];
      return prefixes.every((pre) =>
        Object.entries(p.stageRecords).some(([k, v]) => k.startsWith(pre) && v.stars >= 1)
      );
    },
  },
];

export function evaluateNewStickers(p: Parameters<StickerDef['condition']>[0]): string[] {
  const newly: string[] = [];
  for (const s of STICKERS) {
    if (!p.unlockedStickers.includes(s.id) && s.condition(p)) {
      newly.push(s.id);
    }
  }
  return newly;
}
