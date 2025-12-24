// src/app/page.tsx
"use client";

import { useEffect } from "react";
import { useGame } from "@/store/useGame";
import AvatarRenderer from "@/components/AvatarRenderer";
import Shop from "@/components/Shop";
import Inventory from "@/components/Inventory";
import Stats from "@/components/Stats";
import HabitButton from "@/components/HabitButton";

export default function Home() {
  const loadGame = useGame((s) => s.loadGame);

  useEffect(() => {
    loadGame();
  }, [loadGame]);

  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 max-w-5xl mx-auto">
      <AvatarRenderer />
      <div className="md:col-span-2 space-y-4">
        <Stats />
        <HabitButton />
        <Shop />
        <Inventory />
      </div>
    </main>
  );
}
