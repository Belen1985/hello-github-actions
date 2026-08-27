// 成就配置：check 接收用户统计 state，返回是否达成
export const ACHIEVEMENTS = [
  { id: 'first_lesson', icon: '🌱', name: '初来乍到', desc: '完成第一节课', check: (s) => s.totalLessons >= 1 },
  { id: 'lesson_5', icon: '📚', name: '学海无涯', desc: '累计完成 5 节课', check: (s) => s.totalLessons >= 5 },
  { id: 'lesson_20', icon: '🎓', name: '持之以恒', desc: '累计完成 20 节课', check: (s) => s.totalLessons >= 20 },
  { id: 'words_10', icon: '💎', name: '词汇达人', desc: '累计掌握 10 个单词', check: (s) => s.wordsMastered >= 10 },
  { id: 'words_50', icon: '🏆', name: '词汇大师', desc: '累计掌握 50 个单词', check: (s) => s.wordsMastered >= 50 },
  { id: 'streak_3', icon: '🔥', name: '三日之约', desc: '连续学习 3 天', check: (s) => s.streak >= 3 },
  { id: 'streak_7', icon: '⚡', name: '七日坚持', desc: '连续学习 7 天', check: (s) => s.streak >= 7 },
  { id: 'course', icon: '🏞️', name: '完成首课', desc: '完成一门完整课程', check: (s) => s.completedCourses >= 1 },
  { id: 'post', icon: '💬', name: '社区之声', desc: '发布你的第一帖', check: (s) => s.posts >= 1 },
  { id: 'xp_500', icon: '🚀', name: '蓄力起飞', desc: '累积 500 XP', check: (s) => s.xp >= 500 },
]

export const xpForLevel = (level) => (level - 1) * 1000