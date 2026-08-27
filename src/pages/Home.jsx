import React, { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { COURSES, LEVEL_NAMES } from '../data/courses'
import { langOf } from '../data/languages'
import { ACHIEVEMENTS } from '../data/achievements'
import { IconArrow, IconFlame, IconBolt, IconMic, IconHeadphones, IconBook, IconCompass, IconRepeat } from '../components/icons'

const MODULE_META = {
  word: { label: '单词卡片', icon: IconBook, tint: 'coral', xp: '8xp/词' },
  grammar: { label: '语法练习', icon: IconRepeat, tint: 'sage', xp: '90xp' },
  listen: { label: '听力训练', icon: IconHeadphones, tint: 'sky', xp: '70xp' },
  speak: { label: '口语跟读', icon: IconMic, tint: 'lavender', xp: '100xp' },
}

export default function Home() {
  const { myData, stats } = useStore()
  const nav = useNavigate()

  const { lang, activeCourse, pathLessons, next, unlockedList } = useMemo(() => {
    const lang = myData?.language || 'ja'
    const langCur = COURSES.filter((c) => c.lang === lang)
    const activeCourse = langCur.find((c) => !(myData.completedCourseIds?.[c.id]))
    const pathLessons = activeCourse ? activeCourse.lessons.filter((l) => !myData.lessonsDone[l.id]).slice(0, 3) : []
    const next = activeCourse ? activeCourse.lessons.find((l) => !myData.lessonsDone[l.id]) : null
    const unlocked = new Set(stats?.unlocked || [])
    const unlockedList = ACHIEVEMENTS.filter((a) => unlocked.has(a.id)).slice(0, 4)
    return { lang, activeCourse, pathLessons, next, unlockedList }
  }, [myData, stats])

  if (!stats) return null
  const langMeta = langOf(lang)
  const activePct = activeCourse
    ? Math.round((activeCourse.lessons.filter((l) => myData.lessonsDone[l.id]).length / activeCourse.lessons.length) * 100)
    : 100

  const hour = new Date().getHours()
  const greet = hour < 12 ? '早上好' : hour < 18 ? '下午好' : '晚上好'

  return (
    <div className="home">
      {/* 顶部问候 */}
      <section className="home-hello">
        <div>
          <h1>{greet}，{myData?.name || '同学'}</h1>
          <p className="sub">今天已经连续学习 <b>{stats.streak} 天</b>，继续加油，把今天的语言泡起来吧。</p>
        </div>
        <div className="hello-streak">
          <span className="streak big">🔥</span>
          <div>
            <b>{stats.streak} 天</b>
            <em>连续学习</em>
          </div>
        </div>
      </section>

      {!activeCourse && (
        <section className="all-done card fade-in">
          <div className="all-done-mark">🎉</div>
          <div>
            <h2>全部课程已完成！</h2>
            <p>你已经完成了本语种的全部课程，真是太棒了。</p>
          </div>
          <Link to="/courses" className="btn btn-ghost">去学新语种</Link>
        </section>
      )}

      {activeCourse && (
        <section className="home-grid">
          {/* 继续学习 hero + 进度环 */}
          <div className="continue card fade-in">
            <div className="continue-left">
              <span className={`pill-lang pill-${langMeta.accent}`}>{langMeta.name}</span>
              <h2>继续学习</h2>
              <p className="course-name">{activeCourse.title}</p>
              <p className="level-line">
                <span className="chip">{activeCourse.levelName}</span>
                <span className="muted">{activeCourse.duration}</span>
              </p>
              <button
                className="btn btn-primary big"
                onClick={() => next && nav(`/lesson/${activeCourse.id}/${next.id}`)}
              >
                继续第 {next ? activeCourse.lessons.indexOf(next) + 1 : '-'} 课 · {next?.title}
                <IconArrow width={18} height={18} />
              </button>
            </div>
            <ProgressRing pct={activePct} label={`${activePct}%`} />
          </div>

          {/* 今日学习路径（个性化推荐） */}
          <div className="today card fade-in">
            <div className="card-head">
              <h3><IconCompass width={18} height={18} /> 今日学习路径</h3>
              <Link to={`/course/${activeCourse.id}`} className="more">查看课程 →</Link>
            </div>
            {pathLessons.length === 0 ? (
              <p className="empty-hint">本课程已学完，去课程馆开启下一课吧。</p>
            ) : (
              <div className="path-list">
                {pathLessons.map((l, i) => {
                  const M = MODULE_META[l.type]
                  return (
                    <button key={l.id} className="path-item" onClick={() => nav(`/lesson/${activeCourse.id}/${l.id}`)}>
                      <span className="path-num">{i + 1}</span>
                      <span className={`path-icon icon-${l.type}`}><M.icon width={18} height={18} /></span>
                      <span className="path-info">
                        <b>{M.label}</b>
                        <em>{l.title}</em>
                      </span>
                      <span className="path-xp">{l.dur}</span>
                      <IconArrow width={16} height={16} className="path-arrow" />
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 数据总览 */}
      <section className="stat-grid">
        <StatCard icon={IconBolt} tint="mustard" value={stats.xp} label="经验值 XP" />
        <StatCard icon={IconBook} tint="coral" value={stats.wordsMastered} label="掌握单词" />
        <StatCard icon={IconRepeat} tint="sage" value={stats.totalLessons} label="完成课时" />
        <StatCard icon={IconFlame} tint="rose" value={stats.completedCourses} label="学成课程" />
      </section>

      {/* 最近解锁成就 */}
      <section className="achievements-preview">
        <div className="section-row">
          <h3>最近成就</h3>
          <Link to="/me" className="more">全部成就 →</Link>
        </div>
        {unlockedList.length === 0 ? (
          <div className="ach-empty card">
            <span>💡</span>
            <p>完成第一节课，解锁你的第一个徽章吧！</p>
          </div>
        ) : (
          <div className="ach-rail">
            {unlockedList.map((a) => (
              <div key={a.id} className="ach-chip card">
                <span className="ach-emoji">{a.icon}</span>
                <div>
                  <b>{a.name}</b>
                  <em>{a.desc}</em>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function ProgressRing({ pct, label }) {
  const R = 54
  const C = 2 * Math.PI * R
  return (
    <div className="ring-wrap">
      <svg width="136" height="136" viewBox="0 0 128 128" className="ring-svg">
        <circle cx="64" cy="64" r={R} className="ring-bg" />
        <circle cx="64" cy="64" r={R} className="ring-fg"
          strokeDasharray={C}
          strokeDashoffset={C - (C * pct) / 100}
        />
      </svg>
      <div className="ring-label">
        <b>{label}</b>
        <em>已掌握</em>
      </div>
    </div>
  )
}

function StatCard({ icon: I, tint, value, label }) {
  return (
    <div className={`statcard statcard-${tint} card`}>
      <span className="stat-icon"><I width={20} height={20} /></span>
      <div>
        <b>{value}</b>
        <em>{label}</em>
      </div>
    </div>
  )
}