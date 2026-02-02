"use client";

import { GameProvider } from "@/context/GameContext";
import { GameWrapper } from "@/components/GameWrapper";

export default function Home() {
  return (
    <GameProvider>
      <main className="min-h-screen bg-pink-50 flex flex-col items-center justify-center">
        <GameWrapper />
      </main>
    </GameProvider>
  );
}
