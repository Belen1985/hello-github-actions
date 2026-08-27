import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { COURSES, LEVEL_NAMES } from '../data/courses'
import { LANGUAGES, langOf } from '../data/languages'

export default function Courses() {
  const { myData, stats } = useStore()
  const nav = useNavigate()
  const [lang, setLang] = useState(myData?.language || 'ja')

  const courses = COURSES.filter((c) => c.lang === lang)
  const langMeta = langOf(lang)
  const progress = stats?.progress || []

  return (
    <div className="courses fade-in">
      <div className="page-head">
        <div>
          <h1>课程馆</h1>
          <p className="sub">选择一门语言，沿着分级路径稳步进阶。</p>
        </div>
      </div>

      <div className="lang-tabs">
        {LANGUAGES.map((l) => (
          <button key={l.code}
            className={`lang-tab lang-tab-${l.accent} ${lang === l.code ? 'active' : ''}`}
            onClick={() => setLang(l.code)}>
            <span className="t-emoji">{l.emoji}</span>
            <span className="t-meta">
              <b>{l.name}</b>
              <em>{l.native}</em>
            </span>
          </button>
        ))}
      </div>

      <div className="course-strip">
        <div className="strip-head">
          <h2>{langMeta.name}课程体系</h2>
          <p className="sub">{langMeta.slogan}</p>
        </div>
        <div className="course-grid">
          {courses.map((c, idx) => {
            const p = progress.find((x) => x.course.id === c.id)
            const pct = p?.pct ?? 0
            const done = p?.done ?? 0
            const completed = pct === 100
            return (
              <div key={c.id} className={`course-card ${completed ? 'done' : ''}`} onClick={() => nav(`/course/${c.id}`)}>
                <div className="course-top">
                  <span className="course-emoji">{c.emoji}</span>
                  <span className="chip level-chip">{LEVEL_NAMES[c.level - 1]}</span>
                </div>
                <h3>{c.title}</h3>
                <p className="course-desc">{c.desc}</p>
                <div className="course-meta">
                  <span>{c.duration}</span>
                  <span>{c.learners.toLocaleString()} 人学过</span>
                </div>
                <div className="course-progress">
                  <div className="bar"><i style={{ width: pct + '%', background: 'var(--coral)' }} /></div>
                  <span className="bar-label">{completed ? '已学成 ✓' : `${done}/${c.lessons.length} 课 · ${pct}%`}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}