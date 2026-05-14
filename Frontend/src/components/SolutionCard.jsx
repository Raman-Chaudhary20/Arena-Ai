import MarkdownRenderer from './MarkdownRenderer'

const CopyIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)

const RobotIcon = ({ color }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
    <circle cx="9" cy="16" r="1" fill={color} />
    <circle cx="15" cy="16" r="1" fill={color} />
    <path d="M8 20h8" />
    <line x1="12" y1="7" x2="12" y2="11" />
  </svg>
)

export default function SolutionCard({ model, label, score, maxScore, content, accentColor, glowColor, isWinner, isLoading }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(content || '')
  }

  return (
    <div
      id={`solution-card-${model}`}
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-card)',
        backdropFilter: 'blur(14px)',
        border: `1px solid ${isWinner ? 'var(--green)' : accentColor + '40'}`,
        borderRadius: 14,
        overflow: 'hidden',
        transition: 'border-color 0.5s, box-shadow 0.5s',
        boxShadow: isWinner
          ? `0 0 24px var(--green-glow), 0 4px 24px rgba(0,0,0,0.3)`
          : `0 0 16px ${glowColor}, 0 4px 20px rgba(0,0,0,0.25)`,
        animation: 'fadeIn 0.5s ease forwards',
        animationDelay: model === 'a' ? '0.1s' : '0.3s',
        opacity: 0,
        width:"50vw"
      }}
    >
      {/* Header */}
      <div style={{
        padding: '14px 16px',
        borderBottom: `1px solid ${accentColor}22`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: `linear-gradient(135deg, ${accentColor}10, transparent)`,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{
            width: 30, height: 30,
            borderRadius: 8,
            background: accentColor + '20',
            border: `1px solid ${accentColor}40`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <RobotIcon color={accentColor} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.84rem', color: '#fff', letterSpacing: '-0.01em' }}>{label}</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              AI Solution
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {isWinner && (
            <div style={{
              padding: '3px 10px',
              borderRadius: 99,
              background: 'rgba(16,185,129,0.15)',
              border: '1px solid rgba(16,185,129,0.4)',
              fontSize: '0.68rem',
              fontWeight: 700,
              color: '#4ade80',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}>
              🏆 Winner
            </div>
          )}
          {score != null && (
            <div style={{
              padding: '4px 12px',
              borderRadius: 99,
              background: 'rgba(16,185,129,0.12)',
              border: '1px solid rgba(16,185,129,0.3)',
              fontSize: '0.85rem',
              fontWeight: 700,
              color: '#4ade80',
            }}>
              {score}/{maxScore}
            </div>
          )}
          {content && (
            <button
              onClick={handleCopy}
              title="Copy content"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 6,
                padding: '5px 7px',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'var(--border-mid)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border-subtle)' }}
            >
              <CopyIcon />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '10px 0' }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 8 }}>
              <span className="typing-dot" style={{ background: accentColor }} />
              <span className="typing-dot" style={{ background: accentColor }} />
              <span className="typing-dot" style={{ background: accentColor }} />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: 4 }}>Generating solution…</span>
            </div>
            {[90, 75, 85, 60, 70].map((w, i) => (
              <div key={i} style={{
                height: 12, borderRadius: 6,
                background: `linear-gradient(90deg, rgba(255,255,255,0.06) 25%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.06) 75%)`,
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s infinite',
                width: `${w}%`,
              }} />
            ))}
          </div>
        ) : content ? (
          <MarkdownRenderer content={content} />
        ) : null}
      </div>
    </div>
  )
}
