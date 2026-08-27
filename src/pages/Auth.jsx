import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { LANGUAGES } from '../data/languages'

export default function Auth() {
  const { api, state } = useStore()
  const nav = useNavigate()
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [language, setLanguage] = useState(LANGUAGES[0].code)
  const [goal, setGoal] = useState('初级')
  const [error, setError] = useState('')

  if (state.curUid) { nav('/home', { replace: true }); return null }

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!email || !pass) return setError('请填写邮箱和密码')
    if (mode === 'register') {
      if (!name.trim()) return setError('请填写昵称')
      const r = api.register(name.trim(), email.trim(), pass)
      if (!r.ok) { setError(r.msg); return }
      api.setProfile({ language, goal })
      nav('/home', { replace: true })
    } else {
      const r = api.login(email.trim(), pass)
      if (!r.ok) { setError(r.msg); return }
      nav('/home', { replace: true })
    }
  }

  return (
    <div className="auth">
      <div className="orb orb-coral" />
      <div className="orb orb-lavender" />
      <form className="auth-card fade-in" onSubmit={submit}>
        <div className="auth-logo">
          <span className="brand-mark big">🌱</span>
          <h1>语林</h1>
          <p>泡在语言里，不知不觉学会</p>
        </div>

        <div className="auth-tabs">
          <button type="button" className={mode === 'login' ? 'tab active' : 'tab'} onClick={() => { setMode('login'); setError('') }}>登录</button>
          <button type="button" className={mode === 'register' ? 'tab active' : 'tab'} onClick={() => { setMode('register'); setError('') }}>注册</button>
        </div>

        {error && <div className="auth-error">{error}</div>}

        {mode === 'register' && (
          <label className="field">
            <span>昵称</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="你的称呼" autoComplete="nickname" />
          </label>
        )}

        <label className="field">
          <span>邮箱</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
        </label>

        <label className="field">
          <span>密码</span>
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="至少 6 位" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
        </label>

        {mode === 'register' && (
          <>
            <div className="field">
              <span>想学的语言</span>
              <div className="lang-pick">
                {LANGUAGES.map((l) => (
                  <button type="button" key={l.code}
                    className={`lang-pick-item ${language === l.code ? 'selected' : ''}`}
                    onClick={() => setLanguage(l.code)}>
                    <span>{l.emoji}</span>{l.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <span>当前水平</span>
              <div className="goals">
                {['零基础','初级','中级'].map((g) => (
                  <button type="button" key={g}
                    className={`goal-item ${goal === g ? 'selected' : ''}`}
                    onClick={() => setGoal(g)}>{g}</button>
                ))}
              </div>
            </div>
          </>
        )}

        <button type="submit" className="btn btn-primary btn-block big">
          {mode === 'login' ? '登录' : '创建账号，开始学习'}
        </button>

        <p className="auth-foot">
          {mode === 'login' ? '还没有账号？' : '已有账号？'}
          <a onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}>{mode === 'login' ? '去注册' : '去登录'}</a>
        </p>
        <p className="auth-back"><Link to="/">← 返回首页</Link></p>
      </form>
    </div>
  )
}