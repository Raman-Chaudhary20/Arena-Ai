import { useEffect, useState } from 'react'

const GavelIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 13L9 8" /><path d="M3 21l6-6" /><path d="M9 8l4-4 6 6-4 4z" />
    <path d="M21 21H3" />
  </svg>
)

function ScoreBar({ label, score, maxScore, color, delay = 0 }) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setWidth((score / maxScore) * 100), delay + 300)
    return () => clearTimeout(t)
  }, [score, maxScore, delay])

  return (
    <div style={{ marginBottom: 12, width: "100vw" }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: color }}>{score}/{maxScore}</span>
      </div>
      <div className="score-bar-track">
        <div
          className="score-bar-fill"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}aa, ${color})`,
          }}
        />
      </div>
    </div>
  )
}

export default function JudgeCard({ judge, isLoading }) {
  const winnerScore = judge ? Math.max(judge.solution_1_score, judge.solution_2_score) : 0
  const winnerLabel = judge
    ? (judge.solution_1_score >= judge.solution_2_score ? 'Solution A' : 'Solution B')
    : null

  return (
    <div
      id="judge-card"
      style={{
        width: '100%',
        minWidth: 300,
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(20,22,30,0.9)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 0 40px rgba(139,92,246,0.12), 0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
        animation: 'fadeIn 0.5s ease 0.2s forwards',
        opacity: 0,
        position: 'relative',
      }}
    >
      {/* Glow accent top */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '60%', height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)',
      }} />

      {/* Header */}
      <div style={{
        padding: '5px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(59,130,246,0.08))',
        textAlign: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap:5 }}>
        <div style={{
          width: 38, height: 38, borderRadius: '8px', margin: '2%',
          background: 'rgba(139,92,246,0.15)',
          border: '1px solid rgba(139,92,246,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#a78bfa',
        }}>
          <GavelIcon />
          </div>
          <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#fff', letterSpacing: '-0.01em' }}>AI Judge Verdict</div>
          {/* <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 2 }}>
            Verdict Panel
        </div> */}
          </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 8 }}>
            <div style={{ display: 'flex', gap: 5, justifyContent: 'center', marginBottom: 8 }}>
              <span className="typing-dot" style={{ background: '#a78bfa' }} />
              <span className="typing-dot" style={{ background: '#a78bfa' }} />
              <span className="typing-dot" style={{ background: '#a78bfa' }} />
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center', display: 'block', marginBottom: 10 }}>
              Deliberating…
            </span>
            {[80, 60, 75, 55].map((w, i) => (
              <div key={i} style={{
                height: 10, borderRadius: 5,
                background: `linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%)`,
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s infinite',
                width: `${w}%`,
              }} />
            ))}
          </div>
        ) : judge ? (
          <>
            {/* Winner badge */}
            <div style={{
              textAlign: 'center',
              marginBottom: 18,
              padding: '12px',
              borderRadius: 10,
              background: 'rgba(16,185,129,0.08)',
              border: '1px solid rgba(16,185,129,0.25)',
            }}>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>
                Winner
              </div>
              <div style={{
                fontSize: '1.1rem', fontWeight: 800, color: '#4ade80',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}>
                🏆 {winnerLabel}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Score: {winnerScore}/{Math.max(judge.solution_1_score, judge.solution_2_score) === judge.solution_1_score ? '10' : '10'}
              </div>
            </div>

            {/* Score Bars */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                Scores
              </div>
              <ScoreBar label="Solution A" score={judge.solution_1_score} maxScore={10} color="#3b82f6" delay={0} />
              <ScoreBar label="Solution B" score={judge.solution_2_score} maxScore={10} color="#8b5cf6" delay={200} />
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: 'var(--border-subtle)', marginBottom: 14 }} />

            {/* Reasoning A */}
            <div style={{ marginBottom: 14 }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6, marginBottom: 7,
                fontSize: '0.7rem', fontWeight: 700, color: '#60a5fa',
                textTransform: 'uppercase', letterSpacing: '0.08em',
              }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: '#3b82f6' }} />
                Solution A Feedback
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {judge.solution_1_reason}
              </p>
            </div>

            {/* Reasoning B */}
            <div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6, marginBottom: 7,
                fontSize: '0.7rem', fontWeight: 700, color: '#a78bfa',
                textTransform: 'uppercase', letterSpacing: '0.08em',
              }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: '#8b5cf6' }} />
                Solution B Feedback
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {judge.solution_2_reason}
              </p>
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}
