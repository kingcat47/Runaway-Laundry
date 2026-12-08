import type { Ref } from "react";

import type { Player } from "@/types/fallPrototype";
import { FIELD_HEIGHT, FIELD_WIDTH, FLOOR_Y, PLAYER_SIZE } from "@/utils/fallPhysics";
import s from "./styles.module.scss";

interface PlayfieldProps {
  player: Player;
  playfieldRef: Ref<HTMLDivElement>;
  controlsId: string;
}

export default function Playfield({ player, playfieldRef, controlsId }: PlayfieldProps) {
  return (
    <div
      ref={playfieldRef}
      className={s.playfield}
      tabIndex={0}
      role="region"
      aria-label="낙하 테스트"
      aria-describedby={controlsId}
      style={{ aspectRatio: FIELD_WIDTH / FIELD_HEIGHT }}
    >
      <div className={s.floor} aria-hidden="true" style={{ top: `${FLOOR_Y / FIELD_HEIGHT * 100}%` }} />
      <div
        className={s.player}
        data-umbrella-open={player.umbrellaOpen}
        aria-hidden="true"
        style={{
          left: `${player.x / FIELD_WIDTH * 100}%`,
          top: `${player.y / FIELD_HEIGHT * 100}%`,
          width: `${PLAYER_SIZE / FIELD_WIDTH * 100}%`,
        }}
      />
    </div>
  );
}