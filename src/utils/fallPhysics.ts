import type { Player } from "@/types/fallPrototype";

export const FIELD_WIDTH = 960;
export const FIELD_HEIGHT = 540;
export const FLOOR_Y = 480;
export const PLAYER_SIZE = 34;

const MOVE_SPEED = 280;
const GRAVITY = 740;
const MAX_FALL_SPEED = 520;
const UMBRELLA_FALL_SPEED = 95;
const UMBRELLA_BRAKE = 1850;

export function createPlayer(phase: "ready" | "falling" = "ready"): Player {
  return {
    x: 108,
    y: 66,
    fallSpeed: 0,
    umbrellaOpen: false,
    phase,
  };
}

export function movePlayer(
  player: Player,
  direction: number,
  umbrellaOpen: boolean,
  seconds: number,
): Player {
  if (player.phase !== "falling") return player;

  const speedLimit = umbrellaOpen ? UMBRELLA_FALL_SPEED : MAX_FALL_SPEED;
  const fallSpeed = player.fallSpeed > speedLimit
    ? Math.max(speedLimit, player.fallSpeed - UMBRELLA_BRAKE * seconds)
    : Math.min(speedLimit, player.fallSpeed + GRAVITY * seconds);

  const landingY = FLOOR_Y - PLAYER_SIZE;
  const y = Math.min(player.y + fallSpeed * seconds, landingY);
  const landed = y === landingY;
  const x = Math.max(0, Math.min(player.x + direction * MOVE_SPEED * seconds, FIELD_WIDTH - PLAYER_SIZE));

  return {
    x,
    y,
    fallSpeed: landed ? 0 : fallSpeed,
    umbrellaOpen: !landed && umbrellaOpen,
    phase: landed ? "landed" : "falling",
  };
}