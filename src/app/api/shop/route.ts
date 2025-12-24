// src/app/api/rewards/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      id: "sword_1",
      name: "Bronze Sword",
      price: 50,
      type: "weapon",
      stats: { attack: 2 },
    },
    {
      id: "armor_1",
      name: "Leather Armor",
      price: 70,
      type: "armor",
      stats: { defense: 3 },
    },
    {
      id: "pet_1",
      name: "Blue Dragon",
      price: 100,
      type: "pet",
      stats: { luck: 5 },
    },
    // api/rewards/route.ts
    {
      id: "sword",
      name: "Bronze Sword",
      price: 50,
      type: "weapon",
      stats: { attack: 2 },
    },
  ]);
}
