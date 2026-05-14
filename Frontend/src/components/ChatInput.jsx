import { useState, useRef, useEffect } from 'react'

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <line x1="22" y1="2" x2="11" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <polygon points="22,2 15,22 11,13 2,9" fill="currentColor" />
  </svg>
)

export default function ChatInput({ onSend, isLoading, defaultValue = '', placeholder = 'Ask a coding question, problem, or concept…' }) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  // Sync defaultValue (from example clicks) into the textarea
  useEffect(() => {
    if (defaultValue) {
      setValue(defaultValue)
      if (textareaRef.current) {
        textareaRef.current.focus()
        textareaRef.current.style.height = 'auto'
        textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 160) + 'px'
      }
    }
  }, [defaultValue])

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed || isLoading) return
    onSend(trimmed)
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = (e) => {
    setValue(e.target.value)
    // Auto-grow textarea
    e.target.style.height = 'auto'
    e.target.style.height = Math.min(e.target.scrollHeight, 160) + 'px'
  }

  return (
    <div style={{
      padding: '12px 20px 16px',
      background: 'rgba(12,14,20,0.85)',
      backdropFilter: 'blur(20px)',
      borderTop: '1px solid var(--border-subtle)',
      position: 'relative',
      zIndex: 10,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 10,
        background: 'rgba(30,31,38,0.8)',
        border: '1px solid var(--border-mid)',
        borderRadius: 14,
        padding: '10px 12px',
        transition: 'border-color 0.2s',
        boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
      }}
        onFocusCapture={e => e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'}
        onBlurCapture={e => e.currentTarget.style.borderColor = 'var(--border-mid)'}
      >
        <textarea
          id="chat-input"
          ref={textareaRef}
          value={value}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary)',
            fontSize: '0.9rem',
            fontFamily: 'var(--font-sans)',
            lineHeight: 1.6,
            resize: 'none',
            maxHeight: 160,
            overflowY: 'auto',
          }}
        />
        <button
          id="send-btn"
          onClick={handleSend}
          disabled={!value.trim() || isLoading}
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            border: 'none',
            background: value.trim() && !isLoading
              ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
              : 'rgba(255,255,255,0.06)',
            color: value.trim() && !isLoading ? '#fff' : 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: value.trim() && !isLoading ? 'pointer' : 'not-allowed',
            flexShrink: 0,
            transition: 'all 0.2s',
            boxShadow: value.trim() && !isLoading ? '0 0 14px rgba(59,130,246,0.35)' : 'none',
          }}
        >
          {isLoading
            ? <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            : <SendIcon />
          }
        </button>
      </div>
      <div style={{ textAlign: 'center', marginTop: 8, fontSize: '0.68rem', color: 'var(--text-muted)' }}>
        Press <kbd style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 4, padding: '1px 5px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)' }}>Enter</kbd> to send · <kbd style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 4, padding: '1px 5px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)' }}>Shift+Enter</kbd> for new line
      </div>
    </div>
  )
}
