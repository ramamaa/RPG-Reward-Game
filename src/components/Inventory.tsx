"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sword, Shield, PawPrint } from "lucide-react";
import { useGame, ItemType, Item } from "@/store/useGame";
import { ReactNode } from "react";

const ICONS: Record<ItemType, ReactNode> = {
  weapon: <Sword className="w-4 h-4" />,
  armor: <Shield className="w-4 h-4" />,
  pet: <PawPrint className="w-4 h-4" />,
};

export default function Inventory() {
  const game = useGame((s) => s.game);
  const saveGame = useGame((s) => s.saveGame);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {game.inventory.length === 0 && (
          <p className="text-sm text-muted-foreground">No items yet</p>
        )}

        {game.inventory.map((item: Item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border rounded-lg p-2">
            <div className="flex gap-2 items-center">
              {ICONS[item.type]}
              <span>{item.name}</span>
            </div>

            <Button
              size="sm"
              variant="secondary"
              onClick={() =>
                saveGame({
                  ...game,
                  equipped: {
                    ...game.equipped,
                    [item.type]: item,
                  },
                })
              }>
              Equip
            </Button>
          </div>
        ))}

        <Separator />

        <div className="space-y-1">
          <p className="text-sm font-medium">Equipped</p>

          {Object.entries(game.equipped).map(([type, item]) => {
            if (!item) return null;

            return (
              <p key={type} className="text-xs text-muted-foreground">
                {type}: {item.name}
              </p>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
