// src/types/game.ts
export type ItemType = "weapon" | "armor" | "pet";

export interface Item {
  id: string;
  name: string;
  type: ItemType;
}

export interface GameState {
  coins: number;
  level: number;
  xp: number;
  inventory: Item[];
  equipped: Partial<Record<ItemType, Item>>;
}

// src/types/game.ts
export const SHOP_ITEMS = [
  { id: "sword", name: "Bronze Sword", type: "weapon", price: 30 },
  { id: "leather", name: "Leather Armor", type: "armor", price: 50 },
  { id: "dragon", name: "Tiny Dragon", type: "pet", price: 80 },
];
