import type { IslandDef } from '../types';
import { M39_STAGES } from './m39Length';
import { M51_STAGES } from './m51Geometry';
import { M59_STAGES } from './m59Position';
import { M60_STAGES } from './m60Numbers';
import { PREK09_STAGES } from './prek09Thai';
import { T27_PART_A } from './t27p1PartA';
import { T27_PART_B } from './t27p1PartB';

export const ISLANDS: IslandDef[] = [
  {
    id: 'm39',
    subject: 'math',
    order: 1,
    name: 'หุบเขาการวัดความยาว',
    shortName: 'การวัดความยาว',
    pdfTitle: 'M39 การวัดความยาว (ป.1) สสวท.',
    description: 'เปรียบเทียบยาว-สั้น สูง-เตี้ย วัดด้วยหน่วย บวก-ลบ ซม. และเมตร',
    emoji: '📏',
    theme: {
      bg: '#E8F7FF',
      card: '#FFFFFF',
      border: '#9BD7F7',
      shadow: '#73BCE8',
      accent: '#2B9FD9',
      pill: '#D4F0FF',
      text: '#165272',
    },
    stages: M39_STAGES,
    studyCards: [
      {
        title: 'เปรียบเทียบความยาว & ความสูง',
        color: '#DDF4FF',
        emoji: '🦒',
        bullets: [
          'วางปลายด้านหนึ่งให้ "เสมอกัน" ก่อนเสมอ!',
          'แนวนอน ใช้คำว่า ยาวกว่า / สั้นกว่า / ยาวเท่ากัน',
          'แนวตั้ง ใช้คำว่า สูงกว่า / เตี้ยกว่า / สูงเท่ากัน',
        ],
        speak: 'เวลาเปรียบเทียบความยาวหรือความสูง ต้องวางปลายด้านหนึ่งให้เสมอกันก่อนนะจ๊ะ',
      },
      {
        title: 'เซนติเมตร (ซม.) และ เมตร (ม.)',
        color: '#FFF2CC',
        emoji: '📐',
        bullets: [
          'ของสั้น ๆ เช่น ดินสอ ยางลบ วัดเป็น เซนติเมตร (ซม.)',
          'ของยาวหรือสูงมาก เช่น รั้ว เสาไฟ วัดเป็น เมตร (ม.)',
          'จำให้แม่น! 100 เซนติเมตร = 1 เมตร',
        ],
        example: '400 ซม. = 4 ม. | 600 ซม. = 6 ม.',
        speak: 'จำง่าย ๆ เลยจ้า หนึ่งร้อยเซนติเมตร เท่ากับ หนึ่งเมตร',
      },
      {
        title: 'เคล็ดลับโจทย์ปัญหา',
        color: '#FFE3EC',
        emoji: '💡',
        bullets: [
          'ถามว่า "ต่างกันเท่าไร / ยาวกว่ากี่ ซม." → นำมา ลบ (−)',
          'ใช้ไปแล้วเหลือเท่าไร อยากรู้ "ของเดิม" → นำมา บวก (+)',
          'มีอยู่เท่าไร ต้องเพิ่มอีกเท่าไรจึงครบ → นำค่ามาก ลบ ค่าน้อย',
        ],
      },
    ],
    bonusGames: [
      {
        id: 'paintbox-m39',
        title: 'มินิเกมจัดแปรงลงกล่อง',
        desc: 'จากใบงานทบทวนท้ายบท! วัดกล่อง 3 สีแล้วเลือกแปรงที่ใส่ได้พอดี',
        emoji: '🖌️',
      },
    ],
  },
  {
    id: 'm51',
    subject: 'math',
    order: 2,
    name: 'เมืองรูปเรขาคณิตหรรษา',
    shortName: 'รูปเรขาคณิต',
    pdfTitle: 'M51 รูปเรขาคณิต (ป.1) สสวท.',
    description: 'รูปทรง 3 มิติ รูป 2 มิติ ด้านและมุม แบบรูปซ้ำสี รูปร่าง ขนาด',
    emoji: '🧊',
    theme: {
      bg: '#F2EAFF',
      card: '#FFFFFF',
      border: '#C9B1F8',
      shadow: '#A78BE8',
      accent: '#7C53D9',
      pill: '#EDE3FF',
      text: '#3F237A',
    },
    stages: M51_STAGES,
    studyCards: [
      {
        title: 'รูปทรง 3 มิติ 4 แบบ',
        color: '#EDE3FF',
        emoji: '🎲',
        bullets: [
          'ทรงกลม — กลมกลิ้งได้ เช่น ลูกบอล ส้ม แตงโม',
          'ทรงสี่เหลี่ยมมุมฉาก — มี 6 หน้าเรียบ เช่น กล่อง ลูกเต๋า',
          'ทรงกระบอก — หัวท้ายกลมแบน เช่น กระป๋อง แก้วน้ำ',
          'กรวย — ฐานกลม ยอดแหลม เช่น หมวกปาร์ตี้ โคนไอศกรีม',
        ],
      },
      {
        title: 'รูป 2 มิติ นับด้านและมุม',
        color: '#DCF7EE',
        emoji: '🔺',
        bullets: [
          'รูปสามเหลี่ยม → 3 ด้าน 3 มุม',
          'รูปสี่เหลี่ยม → 4 ด้าน 4 มุม',
          'วงกลม และ วงรี → 0 ด้าน 0 มุม (เส้นโค้ง)',
        ],
      },
      {
        title: 'แบบรูปซ้ำ',
        color: '#FFF2CC',
        emoji: '🔁',
        bullets: [
          'หา "ชุดที่ซ้ำ" (เช่น แดง-ฟ้า หรือ ใหญ่-เล็ก)',
          'แบบรูปซ้ำมีทั้งเรื่อง สี, รูปร่าง และ ขนาด!',
        ],
      },
    ],
    bonusGames: [
      {
        id: 'pattern-builder-m51',
        title: 'ต่อขบวนรถไฟแบบรูป',
        desc: 'แตะเลือกสี รูปร่าง และขนาด ให้ขบวนแบบรูปสมบูรณ์!',
        emoji: '🚂',
      },
      {
        id: 'shape-canvas-m51',
        title: 'กระดานวาดรูปเรขาคณิต',
        desc: 'ลองประทับตรารูป 2 มิติ ตามโจทย์ เช่น วงกลมอยู่ในสี่เหลี่ยม!',
        emoji: '🎨',
      },
    ],
  },
  {
    id: 'm59',
    subject: 'math',
    order: 3,
    name: 'สวนสนุกตำแหน่ง & อันดับที่',
    shortName: 'ตำแหน่ง & อันดับ',
    pdfTitle: 'M59 การบอกตำแหน่งและอันดับที่ (ป.1) สสวท.',
    description: 'ซ้าย-ขวา หน้า-หลัง ระหว่าง ตู้ 3×3 ลู่วิ่ง-ว่ายน้ำ เหรียญกีฬาสี',
    emoji: '🏅',
    theme: {
      bg: '#FFF6D9',
      card: '#FFFFFF',
      border: '#F7D37A',
      shadow: '#E5B74B',
      accent: '#C98A00',
      pill: '#FFF0BD',
      text: '#6A4700',
    },
    stages: M59_STAGES,
    studyCards: [
      {
        title: 'คำบอกตำแหน่ง',
        color: '#FFF2CC',
        emoji: '🧭',
        bullets: [
          'ซ้าย / ขวา / ตรงกลาง',
          'ข้างหน้า / ข้างหลัง / ระหว่าง',
          'ชั้นบน / ชั้นกลาง / ชั้นล่าง (เช็กดี ๆ ว่านับชั้นที่ 1 จากล่าง!)',
        ],
      },
      {
        title: 'อันดับที่ & เหรียญรางวัล',
        color: '#FFE5E0',
        emoji: '🥇',
        bullets: [
          'อันดับที่ 1 → เหรียญทอง (เก่งสุด / มากสุด / เร็วสุด)',
          'อันดับที่ 2 → เหรียญเงิน',
          'อันดับที่ 3 → เหรียญทองแดง',
          'กีฬาสี: นับเหรียญทองก่อน ถ้าเท่ากันค่อยดูเหรียญเงิน แล้วทองแดง!',
        ],
      },
    ],
    bonusGames: [
      {
        id: 'cabinet-tap-m59',
        title: 'แตะลิ้นชักเก็บของ 3×3',
        desc: 'ฟังคำสั่งแล้วแตะลิ้นชักที่ถูกต้องด้วยตัวเองเลย!',
        emoji: '🗄️',
      },
    ],
  },
  {
    id: 'm60',
    subject: 'math',
    order: 4,
    name: 'ดินแดนตัวเลข 21–100',
    shortName: 'ตัวเลข 21–100',
    pdfTitle: 'M60 จำนวนนับ 21-100 (ป.1) สสวท.',
    description: 'นับทีละ 10 อ่าน-เขียนเลขไทย ค่าประจำหลัก รูปกระจาย ตารางร้อย',
    emoji: '🔢',
    theme: {
      bg: '#E3FBEA',
      card: '#FFFFFF',
      border: '#8FE0AC',
      shadow: '#60C585',
      accent: '#239452',
      pill: '#D4F7DF',
      text: '#145430',
    },
    stages: M60_STAGES,
    studyCards: [
      {
        title: 'การอ่านเลขลงท้ายด้วย 1',
        color: '#DCF7EE',
        emoji: '🗣️',
        bullets: [
          '21 อ่านว่า ยี่สิบเอ็ด (ไม่ใช่ สองสิบหนึ่ง!)',
          '31, 41, 51, ... อ่านลงท้ายว่า "เอ็ด"',
          '100 อ่านว่า หนึ่งร้อย (เป็นจำนวนสามหลัก)',
        ],
      },
      {
        title: 'หลักสิบ หลักหน่วย & รูปกระจาย',
        color: '#FFF2CC',
        emoji: '🧮',
        bullets: [
          'ตัวหน้า = หลักสิบ (เช่น 64 → 6 มีค่า 60)',
          'ตัวหลัง = หลักหน่วย (เช่น 64 → 4 มีค่า 4)',
          'รูปกระจาย: 64 = 60 + 4 | 90 = 90 + 0',
        ],
      },
      {
        title: 'เครื่องหมาย <  >  = และตารางร้อย',
        color: '#DDF4FF',
        emoji: '🐊',
        bullets: [
          'ปากจระเข้ (> หรือ <) อ้ากว้างหาตัวที่ "มากกว่า" เสมอ!',
          'ตารางร้อย: เดินขวา = +1, เดินซ้าย = −1',
          'ตารางร้อย: เดินลง = +10, เดินขึ้น = −10',
        ],
      },
    ],
    bonusGames: [
      {
        id: 'hundred-slice-m60',
        title: 'ไขปริศนาตารางร้อย',
        desc: 'จากใบงาน 46–47 เติมตัวเลขที่หายไปบนชิ้นส่วนตารางร้อย!',
        emoji: '🧩',
      },
    ],
  },
  {
    id: 'prek09',
    subject: 'thai',
    order: 5,
    name: 'เกาะพยัญชนะ & อักษร 3 หมู่',
    shortName: 'ไตรยางศ์',
    pdfTitle: 'Pre-K09 พยัญชนะและอักษร 3 หมู่.pdf',
    description: 'หน้าที่พยัญชนะ แยกอักษรสูง-กลาง-ต่ำ และพยัญชนะไทย 44 ตัว',
    emoji: '🧺',
    theme: {
      bg: '#FFE9F0',
      card: '#FFFFFF',
      border: '#F7AFC6',
      shadow: '#E586A6',
      accent: '#D14576',
      pill: '#FFD9E6',
      text: '#781C3E',
    },
    stages: PREK09_STAGES,
    studyCards: [
      {
        title: 'สูตรจำอักษร 3 หมู่ (ไตรยางศ์)',
        color: '#FFE3EC',
        emoji: '🌟',
        bullets: [
          'อักษรกลาง (9 ตัว): ก จ ฎ ฏ ด ต บ ป อ ("ไก่ จิก เด็ก ตาย บน ปาก โอ่ง")',
          'อักษรสูง (11 ตัว): ข ฃ ฉ ฐ ถ ผ ฝ ศ ษ ส ห ("ผี ฝาก ถุง ข้าว สาร ให้ ฉัน")',
          'อักษรต่ำ (24 ตัว): ตัวที่เหลือทั้งหมด! มากที่สุดเลย',
        ],
      },
      {
        title: 'หน้าที่ 3 อย่างของพยัญชนะ',
        color: '#FFF2CC',
        emoji: '🧩',
        bullets: [
          '1. พยัญชนะต้น — ใช้ได้ 42 ตัว (ยกเว้น ฃ ฅ เลิกใช้แล้ว)',
          '2. ตัวสะกด — อยู่ท้ายคำ เช่น ดาว, ปาก, ถุง',
          '3. ส่วนประกอบของสระ — มีแค่ 3 ตัว: ว (วัว), ย (เสีย), อ (เสือ)!',
        ],
      },
    ],
    bonusGames: [
      {
        id: 'basket-sort-prek09',
        title: 'จัดตะกร้าอักษร 3 หมู่',
        desc: 'หยิบคำศัพท์ใส่ตะกร้า สูง / กลาง / ต่ำ ให้ครบทั้ง 15 คำ!',
        emoji: '🧺',
      },
      {
        id: 'consonant-board-prek09',
        title: 'กระดานพยัญชนะ 44 ตัวมีเสียง',
        desc: 'แตะพยัญชนะตัวไหนก็ได้ เพื่อฟังเสียงและดูสีอักษร 3 หมู่!',
        emoji: '🔊',
      },
    ],
  },
  {
    id: 't27p1',
    subject: 'thai',
    order: 6,
    name: 'ปราสาทข้อสอบภาษาไทย ป.1',
    shortName: 'ข้อสอบไทย 20 ชุด',
    pdfTitle: 'T27-P1 แนวข้อสอบภาษาไทย (ป.1).pdf',
    description: 'จัดเต็มครบทั้ง 20 ชุด 200 ข้อ! สระ วรรณยุกต์ มาตรา คำควบ ประโยค',
    emoji: '🏰',
    theme: {
      bg: '#F4EDFF',
      card: '#FFFFFF',
      border: '#D0B7FA',
      shadow: '#B08EF0',
      accent: '#7A49CC',
      pill: '#EBDFFF',
      text: '#3F1F75',
    },
    stages: [...T27_PART_A, ...T27_PART_B],
    studyCards: [
      {
        title: 'การผันวรรณยุกต์จำง่าย',
        color: '#EDE3FF',
        emoji: '🎶',
        bullets: [
          'อักษรกลาง (คำเป็น): ผันครบ 5 เสียง (รูปตรงเสียง!)',
          'อักษรสูง (คำเป็น): ผันได้ 3 เสียง (ไม่มีรูป=จัตวา, -่=เอก, -้=โท)',
          'อักษรต่ำ (คำเป็น): ผันได้ 3 เสียง (ไม่มีรูป=สามัญ, -่=โท, -้=ตรี)',
        ],
      },
      {
        title: 'มาตราตัวสะกด 9 แม่',
        color: '#DCF7EE',
        emoji: '📚',
        bullets: [
          'แม่ ก กา = ไม่มีตัวสะกด (ตา ปู งู เตา)',
          'แม่กก (ก ข ค ฆ) • แม่กง (ง) • แม่กด (ด ฎ ฏ ฐ ฑ ฒ ต ถ ท ธ ศ ษ ส จ ช ซ)',
          'แม่กน (น ณ ญ ร ล ฬ) • แม่กบ (บ ป พ ฟ ภ) • แม่กม (ม) • แม่เกย (ย) • แม่เกอว (ว)',
        ],
      },
      {
        title: 'คำควบกล้ำ vs อักษรนำ',
        color: '#FFF2CC',
        emoji: '✨',
        bullets: [
          'ควบกล้ำ = ควบ ร, ล, ว ออกเสียงกล้ำกัน (กรง, แผล, กวาง)',
          'อักษรนำ = ห นำ (หมอ, หลอด, หมา) • อ นำ ย (อย่า, อยู่, อย่าง, อยาก) • 2 พยางค์ (ฉลาด, สนาม)',
          'ประโยค = ประธาน + กริยา + กรรม (เช่น ลิงกินกล้วย)',
        ],
      },
    ],
  },
];

export function getIsland(id: string): IslandDef | undefined {
  return ISLANDS.find((i) => i.id === id);
}

export function getAllQuestions() {
  return ISLANDS.flatMap((i) => i.stages.flatMap((s) => s.questions));
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildMockExam(subject: 'all' | 'math' | 'thai', count: number) {
  const pool = ISLANDS.filter((i) => subject === 'all' || i.subject === subject).flatMap((i) =>
    i.stages.flatMap((s) => s.questions)
  );
  // Balance across islands when 'all'
  if (subject === 'all') {
    const picked: typeof pool = [];
    const byIsland = ISLANDS.map((i) => shuffle(i.stages.flatMap((s) => s.questions)));
    let idx = 0;
    while (picked.length < count && byIsland.some((b) => b.length > 0)) {
      const bucket = byIsland[idx % byIsland.length];
      if (bucket.length > 0) picked.push(bucket.pop()!);
      idx++;
    }
    return shuffle(picked);
  }
  return shuffle(pool).slice(0, count);
}
