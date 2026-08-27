// 语种元数据
export const LANGUAGES = [
  {
    code: 'ja',
    name: '日语',
    native: '日本語',
    emoji: '🌸',
    accent: 'coral',
    slogan: '从五十音到流利日常',
    difficulty: '初级友好',
  },
  {
    code: 'en',
    name: '英语',
    native: 'English',
    emoji: '☀️',
    accent: 'sky',
    slogan: '从零基础到自信开口',
    difficulty: '通用',
  },
  {
    code: 'ko',
    name: '韩语',
    native: '한국어',
    emoji: '🍊',
    accent: 'lavender',
    slogan: '从四十字母到追剧自由',
    difficulty: '初级友好',
  },
]

export const langOf = (code) => LANGUAGES.find((l) => l.code === code)