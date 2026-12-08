export type FallPhase = "ready" | "falling" | "landed";

export interface Player {
  x: number;
  y: number;
  fallSpeed: number;
  umbrellaOpen: boolean;
  phase: FallPhase;
}