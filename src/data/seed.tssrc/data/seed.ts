
import type { Word, Companion } from "../types";

export const words: Word[] = [
  {
    id: "hsk1-001",
    level: 1,
    hanzi: "你好",
    pinyin: "nǐ hǎo",
    meaningTh: "สวัสดี",
    meaningEn: "Hello",
    pos: "คำทักทาย",
    categories: ["คำทักทาย"],
    exampleZh: "你好！",
    examplePinyin: "Nǐ hǎo!",
    exampleTh: "สวัสดี!"
  },
  {
    id: "hsk1-002",
    level: 1,
    hanzi: "谢谢",
    pinyin: "xiè xie",
    meaningTh: "ขอบคุณ",
    meaningEn: "Thank you",
    pos: "คำกริยา",
    categories: ["คำทักทาย"],
    exampleZh: "谢谢你。",
    examplePinyin: "Xiè xie nǐ.",
    exampleTh: "ขอบคุณคุณ"
  },
  {
    id: "hsk1-003",
    level: 1,
    hanzi: "再见",
    pinyin: "zài jiàn",
    meaningTh: "ลาก่อน",
    meaningEn: "Goodbye",
    pos: "คำทักทาย",
    categories: ["คำทักทาย"]
  },
  {
    id: "hsk1-004",
    level: 1,
    hanzi: "我",
    pinyin: "wǒ",
    meaningTh: "ฉัน / ผม",
    meaningEn: "I / Me",
    pos: "สรรพนาม",
    categories: ["สรรพนาม"]
  },
  {
    id: "hsk1-005",
    level: 1,
    hanzi: "你",
    pinyin: "nǐ",
    meaningTh: "คุณ",
    meaningEn: "You",
    pos: "สรรพนาม",
    categories: ["สรรพนาม"]
  },
  {
    id: "hsk1-006",
    level: 1,
    hanzi: "是",
    pinyin: "shì",
    meaningTh: "เป็น / คือ",
    meaningEn: "To be",
    pos: "คำกริยา",
    categories: ["คำกริยา"]
  },
  {
    id: "hsk1-007",
    level: 1,
    hanzi: "不",
    pinyin: "bù",
    meaningTh: "ไม่",
    meaningEn: "Not",
    pos: "คำวิเศษณ์",
    categories: ["คำวิเศษณ์"]
  },
  {
    id: "hsk1-008",
    level: 1,
    hanzi: "学生",
    pinyin: "xué sheng",
    meaningTh: "นักเรียน",
    meaningEn: "Student",
    pos: "คำนาม",
    categories: ["การศึกษา"]
  }
];

export const companions: Companion[] = [
  {
    id: "an",
    name: "เสี่ยวอัน",
    nameZh: "小安",
    emoji: "👩🏻‍🎓",
    type: "เพื่อนสาวผู้แสนอบอุ่น",
    bio: "สาวน้อยใจดี สุภาพ ฉลาด ชอบช่วยเหลือและใส่ใจรายละเอียด มีความอดทนและคอยสนับสนุนเพื่อนเสมอ",
    greeting: "วันนี้เรามาเรียนด้วยกันนะ! ฉันจะคอยเป็นกำลังใจให้เธอเอง 💜",
    traits: ["อ่อนโยน", "ใส่ใจ", "ขยัน", "อดทน", "ขี้อ้อนเล็กน้อย"]
  },
  {
    id: "ming",
    name: "เสี่ยวหมิง",
    nameZh: "小明",
    emoji: "👨🏻‍🎓",
    type: "เพื่อนหนุ่มผู้ร่าเริง",
    bio: "เป็นกันเอง สนุกสนาน ชอบความท้าทาย มีพลังบวกและชอบแข่งขันเพื่อพัฒนาตัวเอง",
    greeting: "พร้อมหรือยัง! วันนี้เรามาเก็บ EXP กันเถอะ!",
    traits: ["ร่าเริง", "มั่นใจ", "ตลก", "กระตือรือร้น"]
  }
];

export const cats: string[] = [
  "ทั้งหมด",
  "คำทักทาย",
  "สรรพนาม",
  "คำกริยา",
  "คำวิเศษณ์",
  "คำนาม",
  "การศึกษา"
];
