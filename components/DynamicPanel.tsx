import React from 'react';
import { useGameContext } from "./GameContext";

function formatDateTime(iso: string) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

const DynamicPanel: React.FC = () => {
  const {
    games,
    selectedGame,
    setSelectedGame,
    loading,
    error,
  } = useGameContext();

  const historicalGames = React.useMemo(
    () => [
      {
        id: "athletic-real-2025-11-30",
        matchup: "Athletic Club 1 x 2 Real Madrid",
        competition: "La Liga",
        dateLabel: "30/11/2025",
        totalGuesses: 240,
        exactHits: 18,
        exactHitRate: 0.075,
        reliability: "Alta",
      },
      {
        id: "arsenal-brentford-2025-11-29",
        matchup: "Arsenal 2 x 0 Brentford",
        competition: "Premier League",
        dateLabel: "29/11/2025",
        totalGuesses: 310,
        exactHits: 42,
        exactHitRate: 0.135,
        reliability: "Média",
      },
      {
        id: "brighton-astonvilla-2025-11-28",
        matchup: "Brighton 1 x 1 Aston Villa",
        competition: "Premier League",
        dateLabel: "28/11/2025",
        totalGuesses: 185,
        exactHits: 9,
        exactHitRate: 0.049,
        reliability: "Baixa",
      },
    ],
    []
  );

  // Contexto textual para o painel, derivado dos jogos carregados
  const panelSubtitle = React.useMemo(() => {
    if (!games || games.length === 0) return "";
    const first: any = games[0];
    const rawDate = first.date ?? first.kickoff;
    let formatted = "hoje";
    if (rawDate) {
      try {
        formatted = formatDateTime(rawDate).split(" ")[0];
      } catch {
        formatted = "hoje";
      }
    }
    const champ = games[0].championship;
    if (champ) {
      return `Analisando jogos de ${champ} em ${formatted}`;
    }
    return `Analisando jogos de futebol em ${formatted}`;
  }, [games]);
  console.log("jogos:", games);
  // Painel inicial: lista de jogos / estados vazios
  function renderGameList() {
    if (loading) {
      return (
        <div style={{ padding: 40, textAlign: "center" }}>Carregando jogos...</div>
      );
    }

    if (error) {
      return (
        <div
          style={{
            padding: 40,
            textAlign: "center",
            color: "red",
          }}
        >
          {error}
        </div>
      );
    }

    if (!games || games.length === 0) {
      return (
        <div
          style={{
            background: "#fff",
            borderRadius: "24px",
            boxShadow: "0 18px 45px rgba(15,23,42,0.06)",
            padding: "40px 32px",
            minHeight: "380px",
            minWidth: "320px",
            fontFamily: "Inter, Arial, sans-serif",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "#475569",
            textAlign: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#6366f1",
            }}
          >
            Assistente de palpites de futebol
          </div>

          <h2
            style={{
              margin: 0,
              fontWeight: 600,
              fontSize: "1.35rem",
              color: "#0f172a",
            }}
          >
            Descubra o sentimento da galera para os jogos de hoje
          </h2>

          <p
            style={{
              margin: 0,
              fontSize: "0.95rem",
              maxWidth: 360,
              lineHeight: 1.6,
            }}
          >
            Este painel mostra, em tempo real, para onde estão indo os palpites
            da comunidade: jogos em destaque, resultados mais apostados,
            distribuição de chances e uma análise gerada pela IA para cada
            confronto.
          </p>

          <div
            style={{
              marginTop: 8,
              fontSize: "0.9rem",
              color: "#64748b",
            }}
          >
            Para começar, peça ao assistente para carregar os jogos de hoje:
          </div>

          <div
            style={{
              marginTop: 4,
              padding: "10px 16px",
              borderRadius: 999,
              background: "#eef2ff",
              fontSize: "0.9rem",
              color: "#312e81",
              fontWeight: 500,
              boxShadow: "0 1px 4px rgba(99,102,241,0.25)",
            }}
          >
            "Quais são os próximos jogos de hoje?"
          </div>

          <div
            style={{
              marginTop: 4,
              fontSize: "0.8rem",
              color: "#94a3b8",
            }}
          >
            Depois, você pode pedir detalhes de um jogo específico para ver
            estatísticas de palpites e insights da IA.
          </div>
        </div>
      );
    }

    const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

    return (
      <div
        style={{
          background: "#fff",
          borderRadius: "18px",
          boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
          padding: isMobile ? "20px 16px 24px" : "32px 32px 36px",
          minHeight: isMobile ? "auto" : "400px",
          minWidth: isMobile ? "100%" : "360px",
          maxWidth: isMobile ? "100%" : "380px",
          fontFamily: "Inter, Arial, sans-serif",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ marginBottom: 16 }}>
          <h2
            style={{
              margin: 0,
              marginBottom: 4,
              fontWeight: 600,
              fontSize: "1.25rem",
              color: "#0f172a",
            }}
          >
            Próximos jogos
          </h2>
          {panelSubtitle && (
            <div
              style={{
                fontSize: "0.86rem",
                color: "#6b7280",
              }}
            >
              {panelSubtitle}
            </div>
          )}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            overflowY: isMobile ? "visible" : "auto",
            paddingRight: isMobile ? 0 : 4,
            maxHeight: isMobile ? "none" : "520px",
          }}
        >
          {games.map((game) => {
            const mainStat = (game as any).stats?.[0];
            return (
              <div
                key={game.id}
                style={{
                  background: "#f9fafb",
                  borderRadius: 16,
                  boxShadow: "0 1px 4px rgba(15,23,42,0.04)",
                  padding: "16px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div
                  style={{
                    fontWeight: 500,
                    fontSize: "1.02rem",
                    color: "#0f172a",
                  }}
                >
                  {game.homeTeam} <span style={{ color: "#6366f1" }}>vs</span>{" "}
                  {game.awayTeam}
                </div>
                <div style={{ fontSize: "0.9rem", color: "#6b7280" }}>
                  {formatDateTime((game as any).date ?? (game as any).kickoff)}
                  {" "}· {game.championship}
                </div>
                <div style={{ fontSize: "0.9rem", color: "#4b5563" }}>
                  Palpites: {game.guesses} · Placar médio: <b>{game.avgScore}</b>
                </div>
                {mainStat && (
                  <div
                    style={{
                      fontSize: "0.86rem",
                      color: "#6366f1",
                      marginTop: 2,
                    }}
                  >
                    Tendência: <b>{mainStat.label}</b> ({mainStat.value}%)
                  </div>
                )}
                <button
                  style={{
                    marginTop: 10,
                    alignSelf: "flex-start",
                    background: "#6366f1",
                    color: "#fff",
                    border: "none",
                    borderRadius: 999,
                    padding: "7px 18px",
                    fontWeight: 500,
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                  onClick={() => setSelectedGame(game)}
                >
                  Ver detalhes
                </button>
              </div>
            );
          })}
        </div>

        {/* Seção de análises de jogos anteriores (mock) */}
        <section
          style={{
            marginTop: 24,
            paddingTop: 16,
            borderTop: "1px solid #e5e7eb",
            fontSize: "0.9rem",
            color: "#475569",
          }}
        >
          <div
            style={{
              marginBottom: 8,
              fontWeight: 500,
              fontSize: "0.95rem",
              color: "#0f172a",
            }}
          >
            Análises de jogos anteriores
          </div>
          <p
            style={{
              margin: 0,
              marginBottom: 12,
              lineHeight: 1.5,
            }}
          >
            Além dos próximos jogos, o assistente também aprende com o histórico.
            Abaixo você vê exemplos de partidas já encerradas, quantos palpites
            foram feitos, quantos acertaram o placar em cheio e o nível de
            confiabilidade da torcida.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {historicalGames.map((hg) => (
              <div
                key={hg.id}
                style={{
                  borderRadius: 12,
                  background: "#f9fafb",
                  padding: "10px 12px",
                  border: "1px solid #e5e7eb",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 8,
                    marginBottom: 2,
                  }}
                >
                  <span
                    style={{
                      fontWeight: 500,
                      color: "#0f172a",
                    }}
                  >
                    {hg.matchup}
                  </span>
                  <span
                    style={{
                      fontSize: "0.8rem",
                      color: "#6b7280",
                    }}
                  >
                    {hg.dateLabel} · {hg.competition}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "#4b5563",
                    marginBottom: 2,
                  }}
                >
                  Palpites: {hg.totalGuesses} · Acertos de placar exato:{" "}
                  <b>
                    {hg.exactHits} (
                    {(hg.exactHitRate * 100).toFixed(1)}%)
                  </b>
                </div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "#6b7280",
                  }}
                >
                  Nível de confiabilidade da torcida:{" "}
                  <span
                    style={{
                      fontWeight: 500,
                      color:
                        hg.reliability === "Alta"
                          ? "#16a34a"
                          : hg.reliability === "Média"
                          ? "#f97316"
                          : "#dc2626",
                    }}
                  >
                    {hg.reliability}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Painel de detalhes do jogo
  function renderGameDetails() {
    const game = selectedGame;
    if (!game) return null;
    return (
      <div
        style={{
          background: "#fff",
          borderRadius: "18px",
          boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
          padding: "40px",
          minHeight: "400px",
          minWidth: "350px",
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        <button
          style={{
            marginBottom: '18px',
            background: '#f1f5f9',
            color: '#6366f1',
            border: 'none',
            borderRadius: '8px',
            padding: '6px 16px',
            fontWeight: 500,
            cursor: 'pointer',
            fontSize: '0.97rem',
            alignSelf: 'flex-start',
          }}
          onClick={() => setSelectedGame(null)}
        >← Voltar</button>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            marginBottom: 18,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontWeight: 600,
              fontSize: "1.35rem",
              color: "#0f172a",
            }}
          >
            {game.homeTeam} <span style={{ color: "#6366f1" }}>vs</span> {game.awayTeam}
          </h2>
          <div style={{ fontSize: "0.95rem", color: "#6b7280" }}>
            {formatDateTime((game as any).date ?? (game as any).kickoff)} ·{" "}
            <span style={{ fontWeight: 500 }}>{game.championship || "Indefinido"}</span>
          </div>
        </div>

        <div
          style={{
            fontSize: "0.95rem",
            color: "#4b5563",
            marginBottom: 18,
            display: "flex",
            gap: 16,
          }}
        >
          <span>
            <span style={{ fontWeight: 500, color: "#111827" }}>Palpites:</span>{" "}
            {game.guesses}
          </span>
          <span>
            <span style={{ fontWeight: 500, color: "#111827" }}>Placar médio:</span>{" "}
            <b>{game.avgScore}</b>
          </span>
        </div>

        {game.stats && game.stats.length > 0 && (
          <section style={{ marginBottom: 24 }}>
            <h3
              style={{
                margin: 0,
                marginBottom: 8,
                fontWeight: 500,
                fontSize: "1.05rem",
                color: "#0f172a",
              }}
            >
              Estatísticas dos palpites
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {game.stats.map((stat: any) => (
                <div
                  key={stat.label}
                  style={{ display: "flex", flexDirection: "column", gap: 4 }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.88rem",
                      color: "#4b5563",
                    }}
                  >
                    <span>{stat.label}</span>
                    <span style={{ fontWeight: 500, color: "#111827" }}>
                      {stat.value}%
                    </span>
                  </div>
                  <div
                    style={{
                      position: "relative",
                      height: 8,
                      borderRadius: 999,
                      background: "#e5e7eb",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: `${Math.max(0, Math.min(100, stat.value))}%`,
                        background: stat.label.toLowerCase().includes("vitória")
                          ? "#4f46e5"
                          : stat.label.toLowerCase().includes("empate")
                          ? "#10b981"
                          : "#f97316",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {game.mostGuessedScores && game.mostGuessedScores.length > 0 && (
          <section style={{ marginBottom: 24 }}>
            <h3
              style={{
                margin: 0,
                marginBottom: 8,
                fontWeight: 500,
                fontSize: "1.05rem",
                color: "#0f172a",
              }}
            >
              Placar mais apostado
            </h3>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {game.mostGuessedScores.map((score: any) => (
                <div
                  key={score.score}
                  style={{
                    background: "#f9fafb",
                    borderRadius: 12,
                    padding: "10px 14px",
                    border: "1px solid #e5e7eb",
                    minWidth: 72,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: "0.98rem",
                      color: "#111827",
                      marginBottom: 2,
                    }}
                  >
                    {score.score}
                  </div>
                  <div
                    style={{
                      fontSize: "0.85rem",
                      color: "#6366f1",
                      fontWeight: 500,
                    }}
                  >
                    {score.count}x
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        {game.analysis && (
          <div
            style={{
              marginTop: '24px',
              padding: '16px 18px',
              borderRadius: '12px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
            }}
          >
            <div
              style={{
                fontWeight: 500,
                fontSize: '1.05rem',
                marginBottom: '6px',
                color: '#0f172a',
              }}
            >
              Análise do assistente
            </div>
            <p
              style={{
                margin: 0,
                fontSize: '0.95rem',
                color: '#334155',
                lineHeight: 1.5,
              }}
            >
              {game.analysis}
            </p>
          </div>
        )}
      </div>
    );
  }

  return selectedGame === null ? renderGameList() : renderGameDetails();
};

export default DynamicPanel;
