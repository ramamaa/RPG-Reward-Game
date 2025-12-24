// src/app/api/habit/route.ts
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST() {
  await connectDB();

  const user = await User.findOne();
  user.coins += 10;
  user.xp += 10;

  if (user.xp >= user.level * 100) {
    user.xp = 0;
    user.level++;
  }

  await user.save();
  return NextResponse.json(user);
}
