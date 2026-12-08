import { useId } from "react";

import Button from "@/components/ui/button";
import { useFallPrototype } from "@/hooks/useFallPrototype";
import Playfield from "./Playfield";
import s from "./styles.module.scss";

export default function FallPrototype() {
  const { player, playfieldRef, restart } = useFallPrototype();
  const controlsId = useId();
  const status = {
    ready: "출발 대기",
    falling: player.umbrellaOpen ? "우산 펼침" : "자유 낙하",
    landed: "착지",
  }[player.phase];

  return (
    <main className={s.prototype}>
      <header className={s.header}>
        <h1>Runaway Laundry</h1>
        <div className={s.actions}>
          <p role="status">{status}</p>
          <Button type="button" variant="secondary" className={s.restart} onClick={restart}>
            {player.phase === "ready" ? "시작" : "다시 시작"}
          </Button>
        </div>
      </header>

      <Playfield player={player} playfieldRef={playfieldRef} controlsId={controlsId} />

      <ul id={controlsId} className={s.controls}>
        <li><kbd>←</kbd> <kbd>→</kbd> 좌우 이동</li>
        <li><kbd>Space</kbd> 누르는 동안 우산 펼치기</li>
        <li><kbd>R</kbd> 재시작</li>
      </ul>
    </main>
  );
}