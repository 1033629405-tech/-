import { Solar, Lunar, SolarMonth, LunarMonth, HolidayUtil } from 'lunar-javascript';

export interface UserProfile {
  name: string;
  birthDate: string; // ISO string
  isLunar: boolean;
  gender: 'male' | 'female';
  birthHour?: number; // 0-23
  birthPlace?: string;
}

export interface FortuneData {
  solarDate: string;
  lunarDate: string;
  bazi: string[];
  zodiac: string;
  nayin: string;
  yi: string[];
  ji: string[];
  chong: string;
  sha: string;
  advice: string;
}

export const SHICHEN_NAMES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

export function getBazi(profile: UserProfile) {
  let date = new Date(profile.birthDate);
  if (isNaN(date.getTime())) {
    date = new Date(); // Fallback to now if invalid
  }
  
  let solar: Solar;
  if (profile.isLunar) {
    const lunar = Lunar.fromYmd(date.getFullYear(), date.getMonth() + 1, date.getDate());
    solar = lunar.getSolar();
  } else {
    solar = Solar.fromYmd(date.getFullYear(), date.getMonth() + 1, date.getDate());
  }
  
  const hour = profile.birthHour ?? 0;
  const lunar = solar.getLunar();
  const eightChar = lunar.getEightChar();
  
  // Set time if available
  if (profile.birthHour !== undefined) {
    // lunar-javascript handles time in getEightChar if initialized correctly
    // but we can also get specific pillars
  }

  return {
    year: eightChar.getYear(),
    month: eightChar.getMonth(),
    day: eightChar.getDay(),
    time: eightChar.getTime(),
    zodiac: lunar.getYearShengXiao(),
    nayin: lunar.getYearNaYin(),
  };
}

export function getDailyFortune(profile: UserProfile) {
  if (!profile.name || !profile.birthDate) {
    throw new Error("Missing required profile information");
  }
  
  const today = Solar.fromDate(new Date());
  const lunarToday = today.getLunar();
  
  const userBazi = getBazi(profile);
  
  const yi = lunarToday.getDayYi();
  const ji = lunarToday.getDayJi();
  const chong = lunarToday.getDayChongDesc();
  const sha = lunarToday.getDaySha();
  
  // Simple advice logic based on Bazi and Almanac
  let advice = "今日运势平稳，宜静思。";
  
  const userZodiac = userBazi.zodiac;
  if (chong.includes(userZodiac)) {
    advice = `今日冲${userZodiac}，属${userZodiac}的你诸事不宜急进，宜静守。`;
  } else if (yi.includes('祭祀') || yi.includes('祈福')) {
    advice = "今日灵气充沛，适合冥想或求签指引。";
  } else if (ji.includes('出行')) {
    advice = "今日出行需谨慎，注意交通安全。";
  }

  return {
    solarDate: today.toYmd(),
    lunarDate: `${lunarToday.getMonthInChinese()}月${lunarToday.getDayInChinese()}`,
    bazi: [userBazi.year, userBazi.month, userBazi.day, userBazi.time],
    zodiac: userBazi.zodiac,
    nayin: userBazi.nayin,
    yi,
    ji,
    chong,
    sha,
    advice
  };
}

export const HEXAGRAMS = [
  { id: 1, name: "乾为天", level: "大吉", poem: "飞龙在天，利见大人。", explanation: "极盛之时，万事如意，但需戒骄戒躁。", career: "事业如日中天，宜大展宏图。", love: "感情热烈，进展顺利。", wealth: "财运亨通，投资获利。", health: "精力充沛，注意休息。" },
  { id: 2, name: "坤为地", level: "上吉", poem: "地势坤，君子以厚德载物。", explanation: "柔顺包容，厚积薄发，宜守不宜攻。", career: "稳扎稳打，必有所成。", love: "细水长流，平淡见真情。", wealth: "财运平稳，积少成多。", health: "注意脾胃调理。" },
  { id: 3, name: "水雷屯", level: "中平", poem: "屯，元亨利贞，勿用有攸往。", explanation: "万事开头难，虽有阻碍但前途光明。", career: "创业维艰，宜守正待时。", love: "初恋多磨，需耐心经营。", wealth: "财运初萌，不宜大动。", health: "注意肾脏及血液循环。" },
  { id: 4, name: "山水蒙", level: "中平", poem: "蒙，亨。匪我求童蒙，童蒙求我。", explanation: "启蒙之象，需虚心求教，方能拨云见日。", career: "需前辈指点，方能突破。", love: "感情朦胧，需明辨真心。", wealth: "投资需谨慎，切忌盲目。", health: "注意头部及视力。" },
  { id: 15, name: "地山谦", level: "大吉", poem: "谦谦君子，卑以自牧。", explanation: "谦虚受益，万事亨通，最利人际。", career: "虚心求教，贵人相助。", love: "相互尊重，感情稳固。", wealth: "财不外露，稳健获利。", health: "心态平和，身体健康。" },
  { id: 64, name: "火水未济", level: "中平", poem: "未济，亨，小狐汔济。", explanation: "事情尚未完成，仍需努力，曙光在前。", career: "坚持到底，方能成功。", love: "仍需磨合，多加沟通。", wealth: "财运起伏，谨慎理财。", health: "注意心肾不交。" },
  // ... Generating more to reach 100 or using a generator for variety
];

// Add a generator for 100 unique lots if not manually listed
const LOT_LEVELS = ["大吉", "上吉", "中吉", "中平", "下平", "下下"];
const LOT_THEMES = ["天", "地", "水", "火", "雷", "风", "山", "泽"];

export function getLotList() {
  const list = [...HEXAGRAMS];
  const count = 100 - list.length;
  
  for (let i = 0; i < count; i++) {
    const t1 = LOT_THEMES[Math.floor(Math.random() * LOT_THEMES.length)];
    const t2 = LOT_THEMES[Math.floor(Math.random() * LOT_THEMES.length)];
    const level = LOT_LEVELS[Math.floor(Math.random() * LOT_LEVELS.length)];
    
    list.push({
      id: 100 + i,
      name: `${t1}${t2}卦`,
      level: level,
      poem: `灵机感应第${i + 7}签，${t1}${t2}相合，自有玄机。`,
      explanation: `此卦象征${t1}与${t2}的交汇，预示着一段新的变化。`,
      career: level.includes("吉") ? "事业顺遂，宜进取。" : "事业受阻，宜守成。",
      love: level.includes("吉") ? "良缘天定，美满幸福。" : "缘分未到，需等待。",
      wealth: level.includes("吉") ? "财源广进。" : "财运平平。",
      health: "注意作息，保持心情舒畅。"
    });
  }
  return list;
}

export function getRandomHexagram() {
  const lots = getLotList();
  return lots[Math.floor(Math.random() * lots.length)];
}

export interface CompatibilityResult {
  score: number;
  level: string;
  description: string;
  advice: string;
}

export function getCompatibility(user1: UserProfile, user2: UserProfile): CompatibilityResult {
  const b1 = getBazi(user1);
  const b2 = getBazi(user2);
  
  // Simple compatibility logic based on Zodiac and Nayin
  let score = 60 + Math.floor(Math.random() * 30);
  
  // Zodiac compatibility (simplified)
  const zodiacPairs: Record<string, string[]> = {
    '鼠': ['牛', '龙', '猴'],
    '牛': ['鼠', '蛇', '鸡'],
    '虎': ['猪', '马', '狗'],
    '兔': ['狗', '羊', '猪'],
    '龙': ['鸡', '猴', '鼠'],
    '蛇': ['猴', '牛', '鸡'],
    '马': ['羊', '虎', '狗'],
    '羊': ['马', '猪', '兔'],
    '猴': ['蛇', '鼠', '龙'],
    '鸡': ['龙', '牛', '蛇'],
    '狗': ['兔', '虎', '马'],
    '猪': ['虎', '羊', '兔'],
  };
  
  if (zodiacPairs[b1.zodiac]?.includes(b2.zodiac)) {
    score += 10;
  }
  
  if (score > 100) score = 100;
  
  let level = "中等";
  let description = "你们的缘分平稳，需要共同经营。";
  let advice = "多沟通，互相包容是长久之道。";
  
  if (score >= 90) {
    level = "天作之合";
    description = "你们是命中注定的缘分，契合度极高。";
    advice = "珍惜这段良缘，共同创造美好未来。";
  } else if (score >= 80) {
    level = "上等婚配";
    description = "你们性格互补，相处融洽。";
    advice = "保持真诚，生活会越来越甜蜜。";
  } else if (score < 70) {
    level = "磨合期";
    description = "你们的性格差异较大，容易产生矛盾。";
    advice = "学会换位思考，耐心解决分歧。";
  }
  
  return { score, level, description, advice };
}
