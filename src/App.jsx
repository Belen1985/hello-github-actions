import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Home from './pages/Home'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import LessonPlayer from './pages/LessonPlayer'
import Community from './pages/Community'
import Me from './pages/Me'
import Shell from './components/Shell'
import { useStore } from './store'

function Protected({ children }) {
  const { state } = useStore()
  if (!state.curUid) return <Navigate to="/auth" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<Auth />} />
      <Route element={<Shell />}>
        <Route path="/home" element={<Protected><Home /></Protected>} />
        <Route path="/courses" element={<Protected><Courses /></Protected>} />
        <Route path="/course/:id" element={<Protected><CourseDetail /></Protected>} />
        <Route path="/lesson/:courseId/:lessonId" element={<Protected><LessonPlayer /></Protected>} />
        <Route path="/community" element={<Protected><Community /></Protected>} />
        <Route path="/me" element={<Protected><Me /></Protected>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}