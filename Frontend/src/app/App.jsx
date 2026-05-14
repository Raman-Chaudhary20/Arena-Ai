import { useState, useCallback } from 'react'
import Sidebar from '../components/Sidebar'
import WelcomeScreen from '../components/WelcomeScreen'
import ArenaView from '../components/ArenaView'
import ChatInput from '../components/ChatInput'
import { sendMessage } from '../services/api'

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function App() {
  const [chats, setChats] = useState([])          // all chat sessions
  const [activeChatId, setActiveChatId] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [inputDefault, setInputDefault] = useState('')

  const activeChat = chats.find(c => c.id === activeChatId) || null

  // Send a new message → creates a new chat session
  const handleSend = useCallback(async (problem) => {
    if (isLoading) return

    const id = Date.now().toString()
    const newChat = {
      id,
      problem,
      solution_1: null,
      solution_2: null,
      judge: null,
      isLoading: true,
      timestamp: formatTime(),
    }

    setChats(prev => [newChat, ...prev])
    setActiveChatId(id)
    setIsLoading(true)
    setInputDefault('')

    try {
      const result = await sendMessage(problem)
      setChats(prev => prev.map(c =>
        c.id === id
          ? {
              ...c,
              problem: result.problem || problem,
              solution_1: result.solution_1,
              solution_2: result.solution_2,
              judge: result.judge,
              isLoading: false,
            }
          : c
      ))
    } catch (err) {
      console.error('Failed to get response:', err)
      setChats(prev => prev.map(c =>
        c.id === id ? { ...c, isLoading: false } : c
      ))
    } finally {
      setIsLoading(false)
    }
  }, [isLoading])

  const handleNewChat = () => {
    setActiveChatId(null)
  }

  const handleExample = (text) => {
    setInputDefault(text)
  }

  return (
    <div
      id="app-root"
      style={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/* Sidebar */}
      <Sidebar
        history={chats}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={setActiveChatId}
      />

      {/* Main area */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Top bar */}
        <div style={{
          padding: '12px 24px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          background: 'rgba(12,14,20,0.6)',
          backdropFilter: 'blur(10px)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: activeChat ? 'var(--green)' : 'var(--text-muted)',
              boxShadow: activeChat ? '0 0 6px var(--green)' : 'none',
            }} />
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              {activeChat ? 'Arena Active' : 'Ready to Battle'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* Model badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                padding: '3px 10px', borderRadius: 99,
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.25)',
                fontSize: '0.7rem', fontWeight: 700,
                color: '#60a5fa',
                textTransform: 'uppercase', letterSpacing: '0.07em',
              }}>
                Model A
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>vs</span>
              <div style={{
                padding: '3px 10px', borderRadius: 99,
                background: 'rgba(139,92,246,0.1)',
                border: '1px solid rgba(139,92,246,0.25)',
                fontSize: '0.7rem', fontWeight: 700,
                color: '#a78bfa',
                textTransform: 'uppercase', letterSpacing: '0.07em',
              }}>
                Model B
              </div>
            </div>
            <div style={{
              padding: '3px 10px', borderRadius: 99,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.7rem',
              color: 'var(--text-muted)',
            }}>
              ⚖️ Judge Enabled
            </div>
          </div>
        </div>

        {/* Content area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {activeChat ? (
            <ArenaView chat={activeChat} />
          ) : (
            <WelcomeScreen onExample={handleExample} />
          )}
        </div>

        {/* Chat Input */}
        <ChatInput
          onSend={handleSend}
          isLoading={isLoading}
          defaultValue={inputDefault}
          placeholder="Describe a coding problem, algorithm, or concept to battle-test…"
        />
      </main>
    </div>
  )
}
