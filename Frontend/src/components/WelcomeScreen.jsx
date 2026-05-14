const examples = [
  'Write a program to calculate the factorial of a number in JavaScript',
  'Explain the difference between REST and GraphQL APIs',
  'Implement a binary search algorithm in Python',
  'What are the SOLID principles in software design?',
]

export default function WelcomeScreen({ onExample }) {
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 60px',
        gap: 32,
      }}
    >
      {/* Hero Icon */}
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: 72, height: 72,
          borderRadius: 18,
          background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))',
          border: '1px solid rgba(59,130,246,0.3)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 20,
          boxShadow: '0 0 30px rgba(59,130,246,0.15)',
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <defs>
              <linearGradient id="bolt-hero" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" fill="url(#bolt-hero)" />
          </svg>
        </div>

        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', marginBottom: 10 }}>
          Welcome to AI Arena
        </h1>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', maxWidth: 440, lineHeight: 1.6, margin: '0 auto' }}>
          Submit a problem or question. Two AI models will compete head-to-head, then a judge scores and picks the winner.
        </p>
      </div>

      {/* Feature Pills */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        {[
          { icon: '🤖', label: 'Two AI Models' },
          { icon: '⚖️', label: 'Judge Scoring' },
          { icon: '🏆', label: 'Winner Declared' },
        ].map(f => (
          <div key={f.label} style={{
            display: 'flex', alignItems: 'center', gap: 7,
            padding: '7px 14px',
            borderRadius: 99,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
            fontWeight: 500,
          }}>
            <span>{f.icon}</span> {f.label}
          </div>
        ))}
      </div>

      {/* Example prompts */}
      <div style={{ width: '100%', maxWidth: 560 }}>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12, textAlign: 'center' }}>
          Try an example
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {examples.map((ex) => (
            <button
              key={ex}
              onClick={() => onExample(ex)}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 10,
                padding: '11px 16px',
                color: 'var(--text-secondary)',
                fontSize: '0.84rem',
                fontFamily: 'var(--font-sans)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(59,130,246,0.08)'
                e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)'
                e.currentTarget.style.color = 'var(--text-primary)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                e.currentTarget.style.borderColor = 'var(--border-subtle)'
                e.currentTarget.style.color = 'var(--text-secondary)'
              }}
            >
              <span>{ex}</span>
              <span style={{ opacity: 0.4, fontSize: '0.9rem', flexShrink: 0 }}>→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
