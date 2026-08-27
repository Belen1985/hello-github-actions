import React, { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../store'
import { courseOf, LEVEL_NAMES } from '../data/courses'
import { langOf } from '../data/languages'
import { IconArrow, IconBack, IconMic, IconHeadphones, IconBook, IconRepeat, IconCheck } from '../components/icons'

const MODULE_META = {
  word: { label: '单词卡片', icon: IconBook, tint: 'coral' },
  grammar: { label: '语法练习', icon: IconRepeat, tint: 'sage' },
  listen: { label: '听力训练', icon: IconHeadphones, tint: 'sky' },
  speak: { label: '口语跟读', icon: IconMic, tint: 'lavender' },
}

export default function CourseDetail() {
  const { id } = useParams()
  const { myData } = useStore()
  const nav = useNavigate()

  const course = courseOf(id)
  const doneSet = myData?.lessonsDone || {}
  const allDone = useMemo(() => course?.lessons.every((l) => doneSet[l.id]), [course, doneSet])
  if (!course) return <div className="page">课程不存在</div>

  const langMeta = langOf(course.lang)
  const doneCount = course.lessons.filter((l) => doneSet[l.id]).length
  const pct = Math.round((doneCount / course.lessons.length) * 100)
  const nextLesson = course.lessons.find((l) => !doneSet[l.id])

  return (
    <div className="course-detail fade-in">
      <Link to="/courses" className="back-link"><IconBack width={16} height={16} /> 返回课程馆</Link>

      <div className={`cd-hero card bg-${course.accent}`}>
        <div className="cd-emoji">{course.emoji}</div>
        <div className="cd-info">
          <div className="cd-tags">
            <span className={`pill-lang pill-${langMeta.accent}`}>{langMeta.name}</span>
            <span className="chip">{LEVEL_NAMES[course.level - 1]} · 第 {course.level} 级</span>
          </div>
          <h1>{course.title}</h1>
          <p>{course.desc}</p>
          <div className="cd-meta">
            <span className="stars">★★★★★ {course.rating}</span>
            <span>{course.learners.toLocaleString()} 人学过</span>
            <span>{course.duration}</span>
          </div>
        </div>
        <div className="cd-cta">
          <ProgressCircle pct={pct} />
          {pct === 100
            ? <button className="btn btn-ghost" onClick={() => nav(`/course/${course.id}`)} disabled><IconCheck /> 已学成</button>
            : <button className="btn btn-primary big"
                onClick={() => nextLesson && nav(`/lesson/${course.id}/${nextLesson.id}`)}>
                继续学习 <IconArrow width={17} height={17} />
              </button>}
        </div>
      </div>

      <div className="cd-mid">
        <div className="cd-modules card">
          <h3>课程包含</h3>
          <div className="module-list">
            {course.lessons.map((l) => {
              const M = MODULE_META[l.type]
              const done = doneSet[l.id]
              return (
                <button key={l.id}
                  className={`module-row ${done ? 'done' : ''}`}
                  onClick={() => nav(`/lesson/${course.id}/${l.id}`)}>
                  <span className={`module-icon icon-${l.type}`}><M.icon width={18} height={18} /></span>
                  <span className="module-info">
                    <b>{M.label}</b>
                    <em>{l.title}</em>
                  </span>
                  <span className="module-dur">{l.dur}</span>
                  {done ? <span className="done-check"><IconCheck width={16} height={16} /></span> : <IconArrow width={16} height={16} className="module-arrow" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProgressCircle({ pct }) {
  const R = 46
  const C = 2 * Math.PI * R
  return (
    <div className="ring-wrap small">
      <svg width="120" height="120" viewBox="0 0 128 128">
        <circle cx="64" cy="64" r={R} className="ring-bg" />
        <circle cx="64" cy="64" r={R} className="ring-fg"
          strokeDasharray={C} strokeDashoffset={C - (C * pct) / 100} />
      </svg>
      <div className="ring-label"><b>{pct}%</b><em>课程进度</em></div>
    </div>
  )
}