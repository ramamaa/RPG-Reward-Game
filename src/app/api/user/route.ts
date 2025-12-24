// src/app/api/user/route.ts
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();

  let user = await User.findOne();

  if (!user) {
    user = await User.create({
      coins: 0,
      level: 1,
      xp: 0,
      inventory: [], // 👈 REQUIRED
      equipped: {}, // 👈 REQUIRED
    });
  }

  return NextResponse.json(user);
}

export async function POST(req: Request) {
  const body = await req.json();
  await connectDB();

  const user = await User.findOneAndUpdate(
    {},
    {
      ...body,
      inventory: body.inventory ?? [],
      equipped: body.equipped ?? {},
    },
    { new: true, upsert: true }
  );

  return NextResponse.json(user);
}
