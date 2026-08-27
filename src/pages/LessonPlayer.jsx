import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../store'
import { courseOf } from '../data/courses'
import { langOf } from '../data/languages'
import { IconBack, IconMic, IconHeadphones, IconBook, IconRepeat, IconPlay, IconCheck, IconArrow, IconBolt } from '../components/icons'

const LANGS = { ja: 'ja-JP', en: 'en-US', ko: 'ko-KR' }
const MODULE = {
  word: { label: '单词卡片', icon: IconBook },
  grammar: { label: '语法练习', icon: IconRepeat },
  listen: { label: '听力训练', icon: IconHeadphones },
  speak: { label: '口语跟读', icon: IconMic },
}

export default function LessonPlayer() {
  const { courseId, lessonId } = useParams()
  const { api, myData } = useStore()
  const nav = useNavigate()

  const course = courseOf(courseId)
  const lesson = course?.lessons.find((l) => l.id === lessonId)
  const langMeta = langOf(course?.lang)
  const done = !!(myData?.lessonsDone[lessonId])

  if (!lesson) return <div className="page">课时不存在</div>

  const lessonIndex = course.lessons.indexOf(lesson)
  const prev = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null
  const next = lessonIndex < course.lessons.length - 1 ? course.lessons[lessonIndex + 1] : null

  const finish = (type, payload = {}) => {
    api.completeLesson(lessonId, type, payload)
    // 若本节为课程最后一课，则标记课程完成
    if (lessonIndex === course.lessons.length - 1) {
      api.markCourseCompleted(courseId)
    }
  }

  return (
    <div className="player fade-in">
      <div className="player-head">
        <div className="player-h-left">
          <Link to={`/course/${courseId}`} className="back-link"><IconBack width={16} height={16} /> 返回课程</Link>
          <div className="player-title">
            <span className={`pill-lang pill-${langMeta.accent}`}>{langMeta.name}</span>
            <span className="chip">{course.levelName}</span>
            <h1>{lesson.title}</h1>
          </div>
        </div>
        <div className="player-h-right">
          {prev && <button className="btn btn-ghost" onClick={() => nav(`/lesson/${courseId}/${prev.id}`)}>上一节</button>}
          {next && <button className="btn btn-ghost" onClick={() => nav(`/lesson/${courseId}/${next.id}`)}>下一节</button>}
          {!next && <button className="btn btn-primary" onClick={() => nav(`/course/${courseId}`)}>完成课程</button>}
        </div>
      </div>

      {done ? (
        <DoneCard courseId={courseId} courseTitle={course.title} nextLesson={next} />
      ) : (
        <LessonBody key={lessonId} lesson={lesson} lang={course.lang} onFinish={finish} />
      )}
    </div>
  )
}

function LessonBody({ lesson, lang, onFinish }) {
  const M = MODULE[lesson.type]
  return (
    <div className="lesson-body">
      <ModuleBar type={lesson.type} />
      <div className="lesson-stage">
        {lesson.type === 'word' && <WordModule lesson={lesson} lang={lang} onFinish={onFinish} />}
        {lesson.type === 'grammar' && <GrammarModule lesson={lesson} lang={lang} onFinish={onFinish} />}
        {lesson.type === 'listen' && <ListenModule lesson={lesson} lang={lang} onFinish={onFinish} />}
        {lesson.type === 'speak' && <SpeakModule lesson={lesson} lang={lang} onFinish={onFinish} />}
      </div>
    </div>
  )
}

function ModuleBar({ type }) {
  const meta = MODULE[type]
  return (
    <div className="module-bar">
      <span className={`module-bar-icon icon-${type}`}><meta.icon width={16} height={16} /></span>
      {type === 'word' && '按卡片背单词：先想、再翻、再判定'}
      {type === 'grammar' && '先看语法要点，再做小测巩固'}
      {type === 'listen' && '戴上耳机，听音辨义'}
      {type === 'speak' && '跟读发音，大胆开口'}
    </div>
  )
}

function speak(text, lang) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = LANGS[lang] || 'ja-JP'
  u.rate = 0.9
  window.speechSynthesis.speak(u)
}

/* 结果卡片 */
function ResultCard({ scoreText, xpText, actions, children }) {
  return (
    <div className="result card fade-in">
      <div className="result-emoji">🎉</div>
      <h2>完成！{scoreText}</h2>
      <div className="result-xp"><IconBolt width={18} height={18} /> {xpText}</div>
      {children}
      <div className="result-actions">{actions}</div>
    </div>
  )
}

/* ------------- 单词卡片 ------------- */
function WordModule({ lesson, onFinish }) {
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState([])
  const [done, setDone] = useState(false)
  const word = lesson.words[i]
  const end = i >= lesson.words.length

  useEffect(() => { setFlipped(false) }, [i])

  if (done || end) {
    const wordKeys = known.map((w) => `${lesson.id}:${w.term}`)
    return (
      <ResultCard scoreText={`认识了 ${known.length}/${lesson.words.length} 个单词`}
        xpText={`+${80 + known.length * 8} XP`}
        actions={<NextActions onFinish={onFinish} lessonId={lesson.id} type="word"
          payload={{ words: wordKeys }} />}
      >
        <div className="result-words">
          {lesson.words.map((w) => (
            <span key={w.term} className={known.includes(w) ? 'rw known' : 'rw'}>
              {known.includes(w) ? '✓' : '·'} {w.term}
            </span>
          ))}
        </div>
      </ResultCard>
    )
  }

  return (
    <div className="word-module">
      <div className="flash-counter">{i + 1} / {lesson.words.length}</div>
      <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
        <div className="flash-inner">
          <div className="flash-front">
            <button className="sound-btn" onClick={(e) => { e.stopPropagation(); speak(word.term, lesson.lang) }}><IconPlay width={16} height={16} /></button>
            <span className="flash-term">{word.term}</span>
            <span className="flash-hint">{word.reading}</span>
            <span className="flash-tap">点卡片翻面</span>
          </div>
          <div className="flash-back">
            <span className="flash-mean">{word.meaning}</span>
            <span className="flash-note">{word.note}</span>
            <span className="flash-ex">{word.example}</span>
          </div>
        </div>
      </div>
      <div className="flash-actions">
        <button className="btn btn-ghost big" onClick={() => { setI(i + 1) }}>再学一次</button>
        <button className="btn btn-primary big" onClick={() => { setKnown([...known, word]); setI(i + 1) }}>
          认识 ✓
        </button>
      </div>
    </div>
  )
}

/* ------------- 语法练习 ------------- */
function GrammarModule({ lesson, onFinish }) {
  const [phase, setPhase] = useState('learn')
  const [qi, setQi] = useState(0)
  const [picked, setPicked] = useState(null)
  const [correct, setCorrect] = useState(0)
  const [done, setDone] = useState(false)
  const total = lesson.quiz.length
  const q = lesson.quiz[qi]

  if (phase === 'learn') {
    return (
      <div className="grammar-learn">
        {lesson.points.map((p, idx) => (
          <div key={idx} className="gpoint card">
            <span className="gpoint-num">{idx + 1}</span>
            <div>
              <b>{p.title}</b>
              <p>{p.explain}</p>
              <code>{p.ex}</code>
            </div>
          </div>
        ))}
        <div className="learn-actions">
          <button className="btn btn-primary big" onClick={() => setPhase('quiz')}>开始小测</button>
        </div>
      </div>
    )
  }

  if (done) {
    return (
      <ResultCard scoreText={`答对 ${correct}/${total} 题`}
        xpText={`+${90 + correct * 10} XP`}
        actions={<><button className="btn btn-ghost" onClick={() => { setPhase('learn'); setQi(0); setCorrect(0); setDone(false) }}>复习要点</button><NextActions onFinish={onFinish} lessonId={lesson.id} type="grammar" payload={{ correct }} /></>}
      />
    )
  }

  const answer = (opt) => {
    setPicked(opt)
    setTimeout(() => {
      if (opt === q.answer) setCorrect(c => c + 1)
      if (qi + 1 >= total) setDone(true)
      else { setQi(qi + 1); setPicked(null) }
    }, 500)
  }

  return (
    <div className="quiz">
      <div className="quiz-counter">第 {qi + 1} / {total} 题</div>
      <div className="quiz-q card"><h2>{q.q}</h2></div>
      <div className="quiz-opts">
        {q.options.map((o, idx) => (
          <button key={idx}
            className={`qopt ${picked !== null && idx === q.answer ? 'right' : ''} ${picked !== null && idx === picked && idx !== q.answer ? 'wrong' : ''}`}
            disabled={picked !== null}
            onClick={() => answer(idx)}>{o}</button>
        ))}
      </div>
    </div>
  )
}

/* ------------- 听力训练 ------------- */
function ListenModule({ lesson, onFinish }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [correct, setCorrect] = useState(0)
  const [done, setDone] = useState(false)
  const total = lesson.items.length
  const item = lesson.items[i]

  const play = () => speak(item.audio, lesson.lang)

  useEffect(() => { if (item) play() }, [i])

  if (done) {
    return (
      <ResultCard scoreText={`听对 ${correct}/${total} 题`}
        xpText={`+${70 + correct * 6} XP`}
        actions={<NextActions onFinish={onFinish} lessonId={lesson.id} type="listen" payload={{ correct }} />}
      ></ResultCard>
    )
  }

  const answer = (idx) => {
    setPicked(idx)
    setTimeout(() => {
      if (idx === item.answer) setCorrect(c => c + 1)
      if (i + 1 >= total) setDone(true)
      else { setI(i + 1); setPicked(null) }
    }, 600)
  }

  return (
    <div className="listen">
      <div className="listen-head">
        <span className="listen-counter">{i + 1} / {total}</span>
        <button className="sound-btn big" onClick={play}><IconHeadphones width={22} height={22} /> 重听</button>
      </div>
      <div className="listen-hint">你听到了什么？</div>
      <div className="quiz-opts">
        {item.options.map((o, idx) => (
          <button key={idx}
            className={`qopt ${picked !== null && idx === item.answer ? 'right' : ''} ${picked !== null && idx === picked && idx !== item.answer ? 'wrong' : ''}`}
            disabled={picked !== null}
            onClick={() => answer(idx)}>{o}</button>
        ))}
      </div>
    </div>
  )
}

/* ------------- 口语跟读 ------------- */
function SpeakModule({ lesson, onFinish }) {
  const [i, setI] = useState(0)
  const [score, setScore] = useState(null)
  const [done, setDone] = useState(false)
  const [rec, setRec] = useState(null)
  const prompts = lesson.prompts
  const cur = prompts[i]

  const nextPrompt = () => {
    if (i + 1 >= prompts.length) setDone(true)
    else { setI(i + 1); setScore(null); setRec(null) }
  }

  if (done) {
    const good = Math.round(3 + Math.random()) // 模拟鼓励分
    return (
      <ResultCard scoreText={`读完了 ${prompts.length} 句，发音很不错！`}
        xpText={`+100 XP`}
        actions={<NextActions onFinish={onFinish} lessonId={lesson.id} type="speak" />}
      ></ResultCard>
    )
  }

  return (
    <div className="speak">
      <div className="speak-counter">{i + 1} / {prompts.length}</div>
      <div className="speak-card card">
        <span className="speak-lang">{lesson.type}</span>
        <h2 className="speak-term">{cur.text}</h2>
        <p className="speak-mean">{cur.translation}</p>
        <button className="btn btn-ghost" onClick={() => speak(cur.text, lesson.lang)}>
          <IconPlay width={16} height={16} /> 听标准发音
        </button>
      </div>

      <div className="speak-mic">
        <button className={`mic-btn ${rec ? 'rec' : ''}`}
          onClick={() => { setRec(!rec); speak(cur.text, lesson.lang) }}>
          <IconMic width={26} height={26} />
        </button>
        <p>{rec ? '正在跟读…（已播放标准音，试试模仿）' : '按住跟读，模仿标准发音'}</p>
      </div>

      <div className="speak-rate">
        <p>你觉得读得如何？</p>
        <div className="rate-btns">
          {[['😄','很标准'],['🙂','还可以'],['😅','有点难']].map(([emoji, label]) => (
            <button key={label}
              className={`rate-btn ${score === label ? 'active' : ''}`}
              onClick={() => setScore(label)}>
              <span>{emoji}</span>{label}
            </button>
          ))}
        </div>
      </div>

      <div className="speak-actions">
        <button className="btn btn-ghost" onClick={nextPrompt}>跳过</button>
        <button className="btn btn-primary big" disabled={!score} onClick={nextPrompt}>
          {score ? '下一句' : '先给自己打个分'}
        </button>
      </div>
    </div>
  )
}

function DoneCard({ courseId, nextLesson }) {
  const nav = useNavigate()
  return (
    <div className="done card fade-in">
      <div className="done-emoji">✅</div>
      <h2>这节课你已经学完啦</h2>
      <p>可以复习，或继续下一节。</p>
      <div className="result-actions">
        {nextLesson && <button className="btn btn-primary" onClick={() => nav(`/lesson/${courseId}/${nextLesson.id}`)}>下一节 <IconArrow width={16} height={16}/></button>}
        <button className="btn btn-ghost" onClick={() => nav(`/course/${courseId}`)}>返回课程</button>
      </div>
    </div>
  )
}

function NextActions({ onFinish, lessonId, type, payload }) {
  const [finished, setFinished] = useState(false)
  return finished ? (
    <div className="finished"><span className="face">🎊</span> 已记录学习成果</div>
  ) : (
    <button className="btn btn-primary big" onClick={() => { onFinish(type, payload); setFinished(true) }}>
      完成本节，领取奖励 <IconBolt width={16} height={16} />
    </button>
  )
}