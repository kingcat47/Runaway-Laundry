import { useCallback, useEffect, useRef, useState } from "react";

import { createPlayer, movePlayer } from "@/utils/fallPhysics";

const movementKeys = new Set(["ArrowLeft", "ArrowRight", "Space"]);
const MAX_FRAME_SECONDS = 0.04;

export function useFallPrototype() {
  const [player, setPlayer] = useState(createPlayer);
  const playfieldRef = useRef<HTMLDivElement>(null);
  const pressedKeys = useRef(new Set<string>());
  const isFalling = player.phase === "falling";

  const restart = useCallback(() => {
    setPlayer(createPlayer("falling"));
    playfieldRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const keys = pressedKeys.current;

    function onKeyDown(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;

      if (event.code === "KeyR") {
        event.preventDefault();
        if (!event.repeat) restart();
        return;
      }

      if (!movementKeys.has(event.code)) return;
      if (event.code === "Space" && event.target instanceof HTMLButtonElement) return;

      event.preventDefault();
      if (keys.has(event.code)) return;

      keys.add(event.code);
      setPlayer((current) => current.phase === "ready" ? createPlayer("falling") : current);
    }

    function onKeyUp(event: KeyboardEvent) {
      keys.delete(event.code);
    }

    function clearKeys() {
      keys.clear();
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", clearKeys);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", clearKeys);
    };
  }, [restart]);

  useEffect(() => {
    if (!isFalling) return;

    let previousTime = performance.now();
    let frame = requestAnimationFrame(tick);

    function tick(now: number) {
      const seconds = Math.max(0, Math.min((now - previousTime) / 1000, MAX_FRAME_SECONDS));
      previousTime = now;
      const keys = pressedKeys.current;
      const direction = Number(keys.has("ArrowRight")) - Number(keys.has("ArrowLeft"));
      const umbrellaOpen = keys.has("Space");

      setPlayer((current) => movePlayer(current, direction, umbrellaOpen, seconds));
      frame = requestAnimationFrame(tick);
    }

    return () => cancelAnimationFrame(frame);
  }, [isFalling]);

  return { player, playfieldRef, restart };
}
