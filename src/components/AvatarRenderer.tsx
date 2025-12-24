// src/components/AvatarRenderer.tsx
"use client";

import Image from "next/image";
import { useGame } from "@/store/useGame";

export default function AvatarRenderer() {
  const equipped = useGame((s) => s.game.equipped);

  return (
    <div className="relative w-32 h-32 border">
      <Image src="/avatar/base/body.svg" fill alt="body" />

      {equipped?.armor && (
        <Image
          src={`/avatar/armor/${equipped.armor.id}.svg`}
          fill
          alt="armor"
        />
      )}

      {equipped?.weapon && (
        <Image
          src={`/avatar/weapons/${equipped.weapon.id}.svg`}
          fill
          alt="weapon"
        />
      )}

      {equipped?.pet && (
        <Image src={`/avatar/pets/${equipped.pet.id}.svg`} fill alt="pet" />
      )}
    </div>
  );
}
