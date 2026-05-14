import SolutionCard from "./SolutionCard";
import JudgeCard from "./JudgeCard";

export default function ArenaView({ chat }) {
  const { problem, solution_1, solution_2, judge, isLoading } = chat;

  const winner = judge
    ? judge.solution_1_score >= judge.solution_2_score
      ? "a"
      : "b"
    : null;

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        padding: "0 20px",
      }}
    >
      {/* Problem banner */}
      <div
        style={{
          padding: "16px 0 14px",
          borderBottom: "1px solid var(--border-subtle)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "flex-start",
            gap: 10,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--border-subtle)",
            borderRadius: 10,
            padding: "10px 14px",
            maxWidth: "100%",
          }}
        >
          <span
            style={{
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              whiteSpace: "nowrap",
              marginTop: 2,
            }}
          >
            Problem
          </span>
          <span
            style={{
              fontSize: "0.88rem",
              color: "var(--text-primary)",
              lineHeight: 1.5,
              fontWeight: 500,
            }}
          >
            {problem}
          </span>
        </div>
      </div>

      {/* Arena labels */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "12px 0 10px",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            flex: 1,
            fontSize: "0.7rem",
            fontWeight: 700,
            color: "#60a5fa",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          ← Model A
        </div>
        <div
          style={{
            flex: 1,
            fontSize: "0.7rem",
            fontWeight: 700,
            color: "#a78bfa",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            textAlign: "right",
          }}
        >
          Model B →
        </div>
        {/* <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'center' }}>
          Verdict
        </div> */}
      </div>

      {/* Three-column arena */}
      <div
        style={{
          // flex: 1,
          display: "flex",
          gap: 14,
          overflow: "hidden",
          paddingBottom: 16,
          height: "100vh",
        }}
      >
        <SolutionCard
          model="a"
          label="Model A"
          score={judge?.solution_1_score}
          maxScore={10}
          content={solution_1}
          accentColor="#3b82f6"
          glowColor="rgba(59,130,246,0.12)"
          isWinner={winner === "a"}
          isLoading={isLoading && !solution_1}
        />

        <SolutionCard
          model="b"
          label="Model B"
          score={judge?.solution_2_score}
          maxScore={10}
          content={solution_2}
          accentColor="#8b5cf6"
          glowColor="rgba(139,92,246,0.12)"
          isWinner={winner === "b"}
          isLoading={isLoading && !solution_2}
        />
      </div>
      <JudgeCard judge={judge} isLoading={isLoading && !judge} />
    </div>
  );
}
