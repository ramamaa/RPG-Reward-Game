// src/lib/game.ts
export function gainXP(user: any, amount: number) {
  user.xp += amount;

  const required = user.level * 100;

  if (user.xp >= required) {
    user.xp -= required;
    user.level += 1;
  }
}
