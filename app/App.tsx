"use client";

import { useCallback } from "react";
import { ChatKitPanel, type FactAction } from "@/components/ChatKitPanel";
import { GameProvider } from "@/components/GameContext";
import { useColorScheme } from "@/hooks/useColorScheme";
import DynamicPanel from "@/components/DynamicPanel";

export default function App() {
  const { scheme, setScheme } = useColorScheme();

  const handleWidgetAction = useCallback(async (action: FactAction) => {
    if (process.env.NODE_ENV !== "production") {
      console.info("[ChatKitPanel] widget action", action);
    }
  }, []);

  const handleResponseEnd = useCallback(() => {
    if (process.env.NODE_ENV !== "production") {
      console.debug("[ChatKitPanel] response end");
    }
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-end bg-slate-100 dark:bg-slate-950">
      <GameProvider>
        <div className="mx-auto w-full max-w-5xl flex gap-8">
          <div className="flex-1">
            <ChatKitPanel
              theme={scheme}
              onWidgetAction={handleWidgetAction}
              onResponseEnd={handleResponseEnd}
              onThemeRequest={setScheme}
            />
          </div>
          <div style={{ minWidth: 350 }}>
            <DynamicPanel />
          </div>
        </div>
      </GameProvider>
    </main>
  );
}
