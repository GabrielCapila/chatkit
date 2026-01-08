"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect, useMemo } from "react";

export type GameSummary = {
  id: string | number;
  homeTeam: string;
  awayTeam: string;
  kickoff: string;
  championship: string;
  guesses: number;
  avgScore: string;
  stats?: { label: string; value: number }[];
  mostGuessedScores?: { score: string; count: number }[];
  analysis?: string;
};

export type GameContextValue = {
  games: GameSummary[];
  setGames: (games: GameSummary[]) => void;
  selectedGame: GameSummary | null;
  setSelectedGame: (game: GameSummary | null) => void;
  loading: boolean;
  setLoading: (value: boolean) => void;
  error: string | null;
  setError: (value: string | null) => void;
};

const GameContext = createContext<GameContextValue | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [games, setGames] = useState<GameSummary[]>([]);
  const [selectedGame, setSelectedGame] = useState<GameSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Evita ficar eternamente em "carregando" caso nenhuma tool seja chamada.
  useEffect(() => {
    if (!loading || games.length > 0) return;

    const timeoutId = globalThis.setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => {
      globalThis.clearTimeout(timeoutId);
    };
  }, [loading, games.length]);

  const contextValue = useMemo(
    () => ({
      games,
      setGames,
      selectedGame,
      setSelectedGame,
      loading,
      setLoading,
      error,
      setError,
    }),
    [games, selectedGame, loading, error]
  );

  return (
    <GameContext.Provider value={contextValue}>
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext(): GameContextValue {
  const ctx = useContext(GameContext);
  console.log("GameContext:", ctx);
  if (!ctx) {
    throw new Error("useGameContext must be used within a GameProvider");
  }
  return ctx;
}
