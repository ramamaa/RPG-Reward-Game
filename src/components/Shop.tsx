"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag } from "lucide-react";
import { useGame } from "@/store/useGame";
import { SHOP_ITEMS } from "@/types/game";

export default function Shop() {
  const game = useGame((s) => s.game);
  const saveGame = useGame((s) => s.saveGame);

  const buyItem = async (item: any) => {
    if (game.coins < item.price) return;

    await saveGame({
      ...game,
      coins: game.coins - item.price,
      inventory: [...game.inventory, item],
    });
  };

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="flex gap-2 items-center">
          <ShoppingBag className="w-4 h-4" />
          Shop
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-3">
        {SHOP_ITEMS.map((item) => {
          const canBuy = game.coins >= item.price;

          return (
            <div
              key={item.id}
              className="flex justify-between items-center border rounded-lg p-3">
              <div>
                <p className="font-medium">{item.name}</p>
                <Badge variant="outline">{item.price} 🪙</Badge>
              </div>

              <Button
                size="sm"
                disabled={!canBuy}
                onClick={() => buyItem(item)}>
                Buy
              </Button>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
