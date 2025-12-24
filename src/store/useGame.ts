"use client";

import { create } from "zustand";

/* ================= TYPES ================= */

export type ItemType = "weapon" | "armor" | "pet";

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  price: number;
}

export interface Equipped {
  weapon?: Item;
  armor?: Item;
  pet?: Item;
}

export interface GameState {
  coins: number;
  level: number;
  xp: number;

  inventory: Item[];
  equipped: Equipped;
}

/* ================= STORE ================= */

interface GameStore {
  game: GameState;

  loadGame: () => Promise<void>;
  saveGame: (game: GameState) => Promise<void>;
  completeHabit: () => Promise<void>;
}

export const useGame = create<GameStore>((set, get) => ({
  /* ---------- INITIAL STATE ---------- */
  game: {
    coins: 0,
    level: 1,
    xp: 0,
    inventory: [],
    equipped: {},
  },

  /* ---------- LOAD FROM BACKEND ---------- */
  loadGame: async () => {
    const res = await fetch("/api/game");
    const data = await res.json();

    if (data?.game) {
      set({ game: data.game });
    }
  },

  /* ---------- SAVE TO BACKEND ---------- */
  saveGame: async (game) => {
    set({ game });

    await fetch("/api/game", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ game }),
    });
  },

  /* ---------- HABIT COMPLETION ---------- */
  completeHabit: async () => {
    const { game } = get();

    const newXp = game.xp + 10;
    const levelUp = newXp >= 100;

    const updatedGame: GameState = {
      ...game,
      xp: levelUp ? newXp - 100 : newXp,
      level: levelUp ? game.level + 1 : game.level,
      coins: game.coins + 5,
    };

    set({ game: updatedGame });

    await fetch("/api/game", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ game: updatedGame }),
    });
  },
}));
