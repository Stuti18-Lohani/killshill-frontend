import { Kol, Signal, LeaderboardKol } from "@/types";

export function transformData(
  kols: Kol[],
  signals: Signal[]
): LeaderboardKol[] {
  const leaderboard = kols.map((kol) => {
    const kolSignals = signals.filter(
      (signal) => signal.kol_id === kol.id
    );

    const totalSignals = kolSignals.length;

    const averageROI =
      totalSignals > 0
        ? kolSignals.reduce((sum, signal) => sum + signal.roi, 0) /
          totalSignals
        : 0;

    const successfulSignals = kolSignals.filter(
      (signal) => signal.status === "TARGET_HIT"
    ).length;

    const accuracy =
      totalSignals > 0
        ? (successfulSignals / totalSignals) * 100
        : 0;

    const lastSignal =
      kolSignals.length > 0
        ? kolSignals.sort(
            (a, b) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime()
          )[0].created_at
        : "";

    return {
      ...kol,
      rank: 0,
      totalSignals,
      averageROI,
      accuracy,
      lastSignal,
      signals: kolSignals,
    };
  });

  leaderboard.sort((a, b) => b.accuracy - a.accuracy);

  leaderboard.forEach((item, index) => {
    item.rank = index + 1;
  });

  return leaderboard;
}