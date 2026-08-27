import React, { useState } from 'react'
import { useStore } from '../store'
import { langOf, LANGUAGES } from '../data/languages'
import { IconHeart, IconEye, IconSend, IconPlus, IconX } from '../components/icons'

export default function Community() {
  const { state, api, me, myData } = useStore()
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)
  const [showCompose, setShowCompose] = useState(false)
  const [draft, setDraft] = useState({ title: '', body: '', lang: myData?.language || 'ja' })
  const [comment, setComment] = useState('')

  const posts = state.posts.filter((p) => filter === 'all' || p.lang === filter)

  const submitPost = () => {
    if (!draft.title.trim() || !draft.body.trim()) return
    api.addPost({
      id: 'u' + Date.now(),
      author: me.name,
      avatar: myData?.avatar || '🐣',
      lang: draft.lang,
      title: draft.title.trim(),
      body: draft.body.trim(),
      likes: 0,
      likesBy: [],
      views: 0,
      time: '刚刚',
      replies: 0,
      comments: [],
    })
    api.setProfile({ postsCount: (myData?.postsCount || 0) + 1 })
    setDraft({ title: '', body: '', lang: myData?.language || 'ja' })
    setShowCompose(false)
  }

  const submitComment = (postId) => {
    if (!comment.trim()) return
    api.addComment(postId, comment.trim())
    // 口语跟读式评论
    setComment('')
  }

  return (
    <div className="community fade-in">
      <div className="page-head row">
        <div>
          <h1>社区</h1>
          <p className="sub">和 32 万学习者一起，分享方法与坚持。</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCompose(true)}>
          <IconPlus width={17} height={17} /> 发布想法
        </button>
      </div>

      <div className="filter-bar">
        <button className={`f-chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>全部</button>
        {LANGUAGES.map((l) => (
          <button key={l.code} className={`f-chip ${filter === l.code ? 'active' : ''}`} onClick={() => setFilter(l.code)}>
            {l.emoji} {l.name}
          </button>
        ))}
      </div>

      {showCompose && (
        <div className="compose card fade-in">
          <div className="compose-head">
            <h3>发布新帖子</h3>
            <button className="icon-btn" onClick={() => setShowCompose(false)}><IconX width={18} height={18} /></button>
          </div>
          <div className="compose-langs">
            {LANGUAGES.map((l) => (
              <button key={l.code} className={`c-lang ${draft.lang === l.code ? 'active' : ''}`}
                onClick={() => setDraft({ ...draft, lang: l.code })}>{l.emoji} {l.name}</button>
            ))}
          </div>
          <input className="compose-title" placeholder="标题：一句话说清你的分享"
            value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          <textarea className="compose-body" rows={3} placeholder="展开说说你的方法、经历或问题……"
            value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
          <div className="compose-actions">
            <button className="btn btn-primary" disabled={!draft.title.trim() || !draft.body.trim()} onClick={submitPost}>发布</button>
          </div>
        </div>
      )}

      <div className="feed">
        {posts.map((p) => {
          const lang = langOf(p.lang)
          const liked = p.likesBy.includes(state.curUid)
          const isOpen = open === p.id
          return (
            <article key={p.id} className="post card fade-in">
              <div className="post-head">
                <span className="avatar">{p.avatar}</span>
                <div className="post-author">
                  <b>{p.author}</b>
                  <em>{p.time}</em>
                </div>
                <span className={`pill-lang pill-${lang.accent}`}>{lang.name}</span>
              </div>
              <h3 className="post-title">{p.title}</h3>
              <p className="post-body">{p.body}</p>
              <div className="post-actions">
                <button className={`pa like ${liked ? 'liked' : ''}`} onClick={() => api.toggleLike(p.id)}>
                  <IconHeart width={17} height={17} /> {p.likes}
                </button>
                <span className="pa stat"><IconEye width={17} height={17} /> {p.views}</span>
                <button className="pa" onClick={() => setOpen(isOpen ? null : p.id)}>
                  💬 {p.replies} 回复
                </button>
              </div>
              {isOpen && (
                <div className="post-open fade-in">
                  <div className="comment-list">
                    {p.comments.map((c, idx) => (
                      <div key={idx} className="comment">
                        <span className="avatar sm">{c.avatar}</span>
                        <div className="comment-bubble">
                          <b>{c.author}</b>
                          <p>{c.body}</p>
                          <em>{c.time}</em>
                        </div>
                      </div>
                    ))}
                    {p.comments.length === 0 && <p className="no-comments">还没有回复，抢个沙发～</p>}
                  </div>
                  <div className="comment-input">
                    <input placeholder="写下你的想法…" value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && submitComment(p.id)} />
                    <button className="btn btn-primary" onClick={() => submitComment(p.id)}>
                      <IconSend width={16} height={16} />
                    </button>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}