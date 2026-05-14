import { useState } from 'react'

const LightningIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id="bolt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>
    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" fill="url(#bolt-grad)" />
  </svg>
)

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const ChatIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
)

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
)

export default function Sidebar({ history, activeChatId, onNewChat, onSelectChat }) {
  return (
    <aside
      id="sidebar"
      style={{
        width: 260,
        minWidth: 260,
        background: 'var(--bg-sidebar)',
        backdropFilter: 'blur(16px)',
        borderRight: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Logo */}
      <div style={{ padding: '20px 18px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))',
            border: '1px solid rgba(59,130,246,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <LightningIcon />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', letterSpacing: '-0.01em', color: '#fff' }}>
              AI Arena
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '0.08em', fontWeight: 600, textTransform: 'uppercase' }}>
              Dual Battle
            </div>
          </div>
        </div>
      </div>

      {/* New Chat Button */}
      <div style={{ padding: '14px 14px 10px' }}>
        <button
          id="new-chat-btn"
          onClick={onNewChat}
          style={{
            width: '100%',
            padding: '9px 14px',
            borderRadius: 9,
            border: '1px solid rgba(59,130,246,0.35)',
            background: 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(139,92,246,0.12))',
            color: '#93c5fd',
            fontSize: '0.82rem',
            fontWeight: 600,
            fontFamily: 'var(--font-sans)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 7,
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(59,130,246,0.22), rgba(139,92,246,0.22))'
            e.currentTarget.style.borderColor = 'rgba(59,130,246,0.6)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(139,92,246,0.12))'
            e.currentTarget.style.borderColor = 'rgba(59,130,246,0.35)'
          }}
        >
          <PlusIcon /> New Challenge
        </button>
      </div>

      {/* History Label */}
      <div style={{ padding: '4px 18px 8px', fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        History
      </div>

      {/* History List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 8px' }}>
        {history.length === 0 ? (
          <div style={{ padding: '20px 10px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            No challenges yet.<br />Send your first problem!
          </div>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectChat(item.id)}
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: 8,
                border: 'none',
                background: activeChatId === item.id
                  ? 'rgba(59,130,246,0.12)'
                  : 'transparent',
                color: activeChatId === item.id ? '#93c5fd' : 'var(--text-secondary)',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-sans)',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 9,
                marginBottom: 2,
                transition: 'all 0.15s',
                borderLeft: activeChatId === item.id ? '2px solid var(--blue)' : '2px solid transparent',
              }}
              onMouseEnter={e => { if (activeChatId !== item.id) e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
              onMouseLeave={e => { if (activeChatId !== item.id) e.currentTarget.style.background = 'transparent' }}
            >
              <ChatIcon style={{ marginTop: 1, flexShrink: 0, opacity: 0.6 }} />
              <div style={{ overflow: 'hidden' }}>
                <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: 500 }}>
                  {item.problem.slice(0, 42)}{item.problem.length > 42 ? '…' : ''}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  {item.timestamp}
                </div>
              </div>
            </button>
          ))
        )}
      </div>

      {/* User Profile */}
      <div style={{
        padding: '14px 14px',
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>
        <div style={{
          width: 32, height: 32,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          fontSize: '0.7rem', fontWeight: 700, color: '#fff',
        }}>
          U
        </div>
        <div>
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>User</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Arena Member</div>
        </div>
      </div>
    </aside>
  )
}
