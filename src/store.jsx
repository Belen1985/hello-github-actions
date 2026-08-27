import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { SEED_POSTS } from './data/community'
import { ACHIEVEMENTS } from './data/achievements'
import { COURSES } from './data/courses'

const KEY = 'lingua-grove-v1'

function todayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}

function yesterdayStr() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}

function baseUserData() {
  return {
    language: '',
    avatar: '🐣',
    goal: '初级',
    xp: 0,
    streak: 0,
    bestStreak: 0,
    lastStudyDate: '',
    lessonsDone: {},
    wordsFound: {},
    postsCount: 0,
    completedCourseIds: {},
    theme: 'ja',
  }
}

const seed = () => ({
  users: [],
  curUid: null,
  data: {},
  posts: SEED_POSTS.map((p) => ({ ...p, likesBy: [] })),
})

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...seed(), ...JSON.parse(raw) }
  } catch (e) { /* ignore */ }
  return seed()
}

const StoreCtx = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  const api = useMemo(() => {
    const touchStreak = (d) => {
      const today = todayStr()
      if (d.lastStudyDate === today) return { streak: d.streak, bestStreak: d.bestStreak }
      const streak = d.lastStudyDate === yesterdayStr() ? d.streak + 1 : 1
      return { streak, bestStreak: Math.max(d.bestStreak, streak), lastStudyDate: today }
    }
    return {
      register(name, email, pass) {
        const exists = state.users.some((u) => u.email.toLowerCase() === email.toLowerCase())
        if (exists) return { ok: false, msg: '该邮箱已注册，请直接登录' }
        const id = 'u' + Date.now()
        const data = baseUserData()
        setState((s) => ({
          ...s,
          users: [...s.users, { id, name, email, pass, avatar: data.avatar }],
          curUid: id,
          data: { ...s.data, [id]: data },
        }))
        return { ok: true }
      },
      login(email, pass) {
        const u = state.users.find((x) => x.email.toLowerCase() === email.toLowerCase() && x.pass === pass)
        if (!u) return { ok: false, msg: '邮箱或密码不正确' }
        setState((s) => ({ ...s, curUid: u.id }))
        return { ok: true }
      },
      logout() {
        setState((s) => ({ ...s, curUid: null }))
      },
      setProfile(patch) {
        setState((s) => ({
          ...s,
          data: { ...s.data, [s.curUid]: { ...s.data[s.curUid], ...patch } },
        }))
      },
      // 完成一节课: chapter = {type:'word', count:n} 等方式记录 xp
      completeLesson(lessonId, type, payload = {}) {
        setState((s) => {
          const d = s.data[s.curUid]
          if (d.lessonsDone[lessonId]) return s // 已学过可跳过
          const streakData = touchStreak(d)
          let xp = 60
          if (type === 'word') {
            xp = 80 + (payload.wordCount || 0) * 8
          }
          if (type === 'listen') xp = 70 + (payload.correct||0) * 6
          if (type === 'grammar') xp = 90 + (payload.correct||0) * 10
          if (type === 'speak') xp = 100

          const data = {
            ...d,
            ...streakData,
            xp: d.xp + xp,
            lessonsDone: { ...d.lessonsDone, [lessonId]: true },
          }
          if (payload.words) {
            data.wordsFound = { ...d.wordsFound }
            payload.words.forEach((k) => { data.wordsFound[k] = true })
          }
          return { ...s, data: { ...s.data, [s.curUid]: data } }
        })
      },
      markCourseCompleted(courseId) {
        setState((s) => {
          const d = s.data[s.curUid]
          if (d.completedCourseIds[courseId]) return s
          const streakData = touchStreak(d)
          return {
            ...s,
            data: {
              ...s.data,
              [s.curUid]: {
                ...d, ...streakData,
                completedCourseIds: { ...d.completedCourseIds, [courseId]: true },
                xp: d.xp + 300,
              },
            },
          }
        })
      },
      addPost(post) {
        setState((s) => ({ ...s, posts: [post, ...s.posts] }))
      },
      toggleLike(postId) {
        setState((s) => ({
          ...s,
          posts: s.posts.map((p) => {
            if (p.id !== postId) return p
            const liked = p.likesBy.includes(s.curUid)
            return {
              ...p,
              likes: liked ? p.likes - 1 : p.likes + 1,
              likesBy: liked ? p.likesBy.filter((x) => x !== s.curUid) : [...p.likesBy, s.curUid],
            }
          }),
        }))
      },
      addComment(postId, text) {
        const me = state.users.find((u) => u.id === state.curUid)
        setState((s) => ({
          ...s,
          posts: s.posts.map((p) => p.id === postId
            ? {
                ...p,
                replies: p.replies + 1,
                comments: [...p.comments, { author: me.name, avatar: s.data[s.curUid].avatar, body: text, time: '刚刚', likes: 0 }],
              }
            : p),
        }))
      },
    }
  }, [state])

  const me = state.users.find((u) => u.id === state.curUid)
  const myData = state.data[state.curUid] || null

  const stats = useMemo(() => {
    if (!myData) return null
    const totalLessons = Object.keys(myData.lessonsDone).length
    const wordsMastered = Object.keys(myData.wordsFound).length
    const completedCourses = Object.keys(myData.completedCourseIds).length

    // 已获得的成就
    const unlocked = ACHIEVEMENTS.filter((a) => a.check({ ...myData, totalLessons, wordsMastered, completedCourses, posts: myData.postsCount, streak: myData.streak })).map((a) => a.id)

    // 课程进度
    const progress = COURSES.map((c) => {
      const done = c.lessons.filter((l) => myData.lessonsDone[l.id]).length
      return { course: c, done, total: c.lessons.length, pct: Math.round((done / c.lessons.length) * 100) }
    })
    return { totalLessons, wordsMastered, completedCourses, unlocked, progress, xp: myData.xp, streak: myData.streak }
  }, [myData])

  const value = { state, api, me, myData, stats }
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export const useStore = () => useContext(StoreCtx)