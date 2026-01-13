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
    <main className="min-h-screen bg-slate-100 dark:bg-slate-950 overflow-y-auto">
      <GameProvider>
        <div className="mx-auto w-full max-w-6xl flex flex-col lg:flex-row gap-8 items-start p-4 md:p-8 pb-32">
          <div className="w-full lg:flex-1">
            <ChatKitPanel
              theme={scheme}
              onWidgetAction={handleWidgetAction}
              onResponseEnd={handleResponseEnd}
              onThemeRequest={setScheme}
            />
          </div>
          <div className="w-full lg:w-[400px]">
            <DynamicPanel />
          </div>
        </div>
      </GameProvider>
    </main>
  );
}
