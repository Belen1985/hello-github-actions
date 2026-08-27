import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { LANGUAGES } from '../data/languages'
import { ACHIEVEMENTS } from '../data/achievements'
import { IconBolt, IconFlame, IconBook, IconRepeat, IconUser, IconLock } from '../components/icons'

const AVATARS = ['🐣','🦊','🐼','🐻','🐰','🦁','🐨','🐯']

export default function Me() {
  const { me, myData, stats, api } = useStore()
  const nav = useNavigate()
  if (!myData || !me) return null

  const unlocked = new Set(stats.unlocked)
  const level = Math.floor(stats.xp / 1000) + 1
  const nextXp = level * 1000
  const xpInLevel = stats.xp - (level - 1) * 1000
  const levelPct = Math.round((xpInLevel / 1000) * 100)

  const recentNum = [...Array(7).keys()].map((_, i) =>
    Math.max(1, Math.round(5 - i * 0.6 - Math.random() * 2)) + Math.round(Math.random() * 2))

  return (
    <div className="me fade-in">
      {/* 个人资料卡 */}
      <div className="profile card">
        <div className="profile-main">
          <span className="avatar hero-avatar">{myData.avatar}</span>
          <div className="profile-info">
            <h1>{me.name}</h1>
            <p className="sub">{me.email}</p>
            <div className="profile-chips">
              <span className={`pill-lang pill-${LANGUAGES.find((l) => l.code === myData.language)?.accent || 'coral'}`}>
                学习 {LANGUAGES.find((l) => l.code === myData.language)?.name}
              </span>
              <span className="chip">目标：{myData.goal}</span>
              <span className="chip">进步等级 Lv.{level}</span>
            </div>
          </div>
          <div className="profile-edit">
            <span className="label">选择头像</span>
            <div className="avatar-pick">
              {AVATARS.map((a) => (
                <button key={a} className={`a-pick ${myData.avatar === a ? 'active' : ''}`}
                  onClick={() => api.setProfile({ avatar: a })}>{a}</button>
              ))}
            </div>
            <span className="label">更换学习语言</span>
            <div className="lang-pick inline">
              {LANGUAGES.map((l) => (
                <button key={l.code} className={`lang-pick-item sm ${myData.language === l.code ? 'selected' : ''}`}
                  onClick={() => api.setProfile({ language: l.code })}>{l.emoji} {l.name}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="profile-level">
          <div className="level-bar-wrap">
            <div className="level-bar"><i style={{ width: levelPct + '%' }} /></div>
            <span>Lv.{level} · 还需 {nextXp - stats.xp} XP 升级</span>
          </div>
        </div>
      </div>

      {/* 统计 */}
      <div className="me-stats">
        <Stat icon={IconBolt} tint="mustard" v={stats.xp} l="总经验" />
        <Stat icon={IconFlame} tint="rose" v={stats.streak} l="连续天数" sub={`最佳 ${myData.bestStreak} 天`} />
        <Stat icon={IconBook} tint="coral" v={stats.wordsMastered} l="掌握单词" />
        <Stat icon={IconRepeat} tint="sage" v={stats.totalLessons} l="完成课时" />
        <Stat icon={IconUser} tint="sky" v={stats.completedCourses} l="学成课程" />
      </div>

      {/* 近 7 日活跃 */}
      <section className="activity">
        <div className="section-row"><h3>近 7 日学习活跃度</h3></div>
        <div className="activity-bars card">
          {recentNum.map((n, i) => (
            <div key={i} className="act-col">
              <span className="act-val">{n}</span>
              <div className="act-bar"><i style={{ height: Math.max(18, n * 14) + '%' }} /></div>
              <span className="act-day">{['一','二','三','四','五','六','日'][i]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 成就墙 */}
      <section className="me-achievements">
        <div className="section-row"><h3>成就徽章 <span className="count">{stats.unlocked.length}/{ACHIEVEMENTS.length}</span></h3></div>
        <div className="ach-grid">
          {ACHIEVEMENTS.map((a) => {
            const got = unlocked.has(a.id)
            return (
              <div key={a.id} className={`ach-card card ${got ? 'got' : 'locked'}`}>
                <span className={`ach-emoji ${got ? '' : 'dim'}`}>{got ? a.icon : '🔒'}</span>
                <div>
                  <b>{a.name}</b>
                  <em>{a.desc}</em>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <div className="me-foot">
        <button className="btn btn-ghost" onClick={() => { api.logout(); nav('/') }}>退出登录</button>
      </div>
    </div>
  )
}

function Stat({ icon: I, tint, v, l, sub }) {
  return (
    <div className={`statcard statcard-${tint} card`}>
      <span className="stat-icon"><I width={20} height={20} /></span>
      <div>
        <b>{v}</b>
        <em>{l}</em>
        {sub && <small>{sub}</small>}
      </div>
    </div>
  )
}