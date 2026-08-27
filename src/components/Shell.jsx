import React from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { langOf } from '../data/languages'
import { IconHome, IconBook, IconChat, IconUser, IconFlame, IconBolt } from './icons'

const NAV = [
  { to: '/home', label: '学习', icon: IconHome },
  { to: '/courses', label: '课程馆', icon: IconBook },
  { to: '/community', label: '社区', icon: IconChat },
]

export default function Shell() {
  const { state, me, myData, stats } = useStore()
  const nav = useNavigate()
  const lang = langOf(myData?.language)

  return (
    <div className="shell">
      <header className="topnav">
        <div className="topnav-inner">
          <NavLink to="/home" className="brand">
            <span className="brand-mark">🌱</span>
            <span className="brand-name">语林 <em>LingualGrove</em></span>
          </NavLink>

          <nav className="nav">
            {NAV.map(({ to, label, icon: I }) => (
              <NavLink key={to} to={to} className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                <I width={17} height={17} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="topnav-right">
            {lang && (
              <span className={`pill-lang pill-${lang.accent}`}>{lang.name}</span>
            )}
            <span className="xp-pill" title="经验值">
              <IconBolt width={15} height={15} /><span>{stats?.xp ?? 0}</span>
            </span>
            <span className="streak-pill" title="连续学习">
              <IconFlame width={15} height={15} /><span>{stats?.streak ?? 0}</span>
            </span>
            <button className="avatar-btn" onClick={() => nav('/me')} title="个人中心">
              <span className="avatar">{myData?.avatar ?? '🐣'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="shell-main">
        <div className="page">
          <Outlet />
        </div>
      </main>
    </div>
  )
}