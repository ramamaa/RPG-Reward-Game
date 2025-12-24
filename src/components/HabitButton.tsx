"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { useGame } from "@/store/useGame";

export default function HabitButton() {
  const completeHabit = useGame((s) => s.completeHabit);

  return (
    <Button
      onClick={completeHabit}
      className="w-full gap-2 bg-green-600 hover:bg-green-700">
      <CheckCircle className="w-4 h-4" />
      Complete Habit
    </Button>
  );
}
