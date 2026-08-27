import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { LANGUAGES } from '../data/languages'
import { IconArrow, IconCheck, IconBook, IconMic, IconHeadphones, IconUser, IconCompass, IconChat, IconTrophy } from '../components/icons'

const FEATURES = [
  { icon: IconBook, title: '分级课程体系', desc: '从入门到高级的科学进阶路径，难度逐级递进，学得扎实。', tint: 'coral' },
  { icon: IconMic, title: '互动式学习', desc: '单词卡片、语法练习、口语跟读、听力训练，全方位沉浸。', tint: 'sky' },
  { icon: IconCompass, title: '个性化推荐', desc: '结合你的目标与进度，智能推荐最适合的下一课。', tint: 'sage' },
  { icon: IconUser, title: '进度追踪', desc: '直观的进度环与连续打卡，每一步努力都看得见。', tint: 'mustard' },
  { icon: IconChat, title: '社区交流', desc: '和同好分享学习方法，互相鼓励，结伴学通一门语言。', tint: 'lavender' },
  { icon: IconTrophy, title: '成就激励', desc: '解锁徽章、积累经验，让坚持学习拥有更多乐趣。', tint: 'rose' },
]

export default function Landing() {
  const { state } = useStore()
  const nav = useNavigate()
  const logged = !!state.curUid

  return (
    <div className="landing">
      <div className="orb orb-coral" />
      <div className="orb orb-sage" />
      <div className="orb orb-mustard" />

      <header className="landing-nav">
        <div className="landing-nav-inner">
          <div className="brand">
            <span className="brand-mark">🌱</span>
            <span className="brand-name">语林 <em>LingualGrove</em></span>
          </div>
          <Link to="/courses" className="nav-link ghost">浏览课程</Link>
          {logged
            ? <Link to="/home" className="btn btn-primary">进入学习台</Link>
            : <Link to="/auth" className="btn btn-primary">开始学习</Link>}
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1 className="hero-title">
              泡在语言里<span className="accent">，</span>不知不觉学会
            </h1>
            <p className="hero-sub">
              语林 · 多语种沉浸式学习平台。英语、日语、韩语，一套科学的
              <b>分级课程</b> + <b>互动练习</b> + <b>个性化路径</b>，
              让你像母语者一样，把每一门语言“泡”会。
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary big" onClick={() => nav(logged ? '/home' : '/auth')}>
                免费开始学习 <IconArrow width={18} height={18} />
              </button>
              <a href="#courses" className="btn btn-ghost big">看看课程</a>
            </div>
            <div className="hero-trust">
              <span>32万+ 学习者</span>
              <span className="dot">·</span>
              <span className="stars">★★★★★</span>
              <span>4.8 平均评分</span>
            </div>
          </div>

          <div className="hero-card">
            <div className="lang-chips">
              {LANGUAGES.map((l) => (
                <span key={l.code} className={`lang-chip lang-chip-${l.accent}`}>
                  <span className="lang-emoji">{l.emoji}</span>
                  <span className="lang-meta">
                    <b>{l.name}</b>
                    <em>{l.native}</em>
                  </span>
                </span>
              ))}
            </div>
            <div className="mini-lesson">
              <div className="mini-head">
                <span className="mini-tag">今日推荐</span>
                <span className="mini-word">日本語完全指南</span>
              </div>
              <div className="mini-flash">
                <span className="mini-term">こんにちは</span>
                <span className="mini-read">kon-nichi-wa</span>
                <span className="mini-meaning">你好</span>
              </div>
              <div className="mini-progress">
                <i style={{ width: '64%' }} />
              </div>
              <div className="mini-foot">
                <span>今日 3/5 课</span>
                <span className="pill-mini">🔥 连续 6 天</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="langs" id="courses">
        <div className="section-head">
          <h2>三门语言，</h2>
          <h2 className="accent">一套科学学习方法</h2>
          <p>为每种语言打造从零到流畅的完整路径</p>
        </div>
        <div className="langs-grid">
          {LANGUAGES.map((l) => (
            <div key={l.code} className={`langcard langcard-${l.accent}`}>
              <div className="langcard-top">
                <span className="langcard-emoji">{l.emoji}</span>
                <div>
                  <h3>{l.name} · {l.native}</h3>
                  <p>{l.slogan}</p>
                </div>
              </div>
              <div className="langcard-tags">
                <span className="tag">分级进阶</span>
                <span className="tag">口语跟读</span>
                <span className="tag">听力训练</span>
              </div>
              <button className="btn btn-soft" onClick={() => nav(logged ? '/courses' : '/auth')}>
                去学习 <IconArrow width={16} height={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="features">
        <div className="section-head">
          <h2>为真正学会一门语言</h2>
          <h2 className="accent">设计的一切</h2>
        </div>
        <div className="features-grid">
          {FEATURES.map(({ icon: I, title, desc, tint }) => (
            <div key={title} className={`feature feature-${tint}`}>
              <span className="feature-icon"><I width={22} height={22} /></span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="cta-inner">
          <h2>今天就开始，<span className="accent">种下第一颗语言种子</span></h2>
          <p>免费注册，包含全部入门课程与基础互动练习。</p>
          <button className="btn btn-primary big" onClick={() => nav(logged ? '/home' : '/auth')}>
            {logged ? '回到学习台' : '立即免费注册'}
          </button>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="brand">
          <span className="brand-mark">🌱</span>
          <span className="brand-name">语林 <em>LingualGrove</em></span>
        </div>
        <p>泡在语言里，不知不觉学会。</p>
      </footer>
    </div>
  )
}