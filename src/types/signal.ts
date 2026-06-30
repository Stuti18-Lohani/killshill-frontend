// src/types/signal.ts

export type SignalDirection = "BUY" | "SELL";

export type SignalStatus =
  | "OPEN"
  | "TARGET_HIT"
  | "STOPLOSS_HIT"
  | "EXPIRED";

export interface Signal {
  id: string;
  kol_id: string;
  symbol: string;
  direction: SignalDirection;

  entry_price: number;
  target_price: number;
  stop_loss: number;

  roi: number;
  status: SignalStatus;

  created_at: string;
}