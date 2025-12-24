"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Coins } from "lucide-react";
import { useGame } from "@/store/useGame";

export default function Stats() {
  const game = useGame((s) => s.game);
  const xpPercent = (game.xp / 100) * 100;

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          Level {game.level}
          <Badge variant="secondary">
            <Coins className="w-3 h-3 mr-1" />
            {game.coins}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Progress value={xpPercent} />
        <p className="text-xs text-muted-foreground mt-1">
          XP: {game.xp} / 100
        </p>
      </CardContent>
    </Card>
  );
}
