// src/types/leaderboard.ts

import { Kol } from "./kol";
import { Signal } from "./signal";

export interface LeaderboardKol extends Kol {
  rank: number;

  accuracy: number;

  totalSignals: number;

  averageROI: number;

  lastSignal: string;

  signals: Signal[];
}