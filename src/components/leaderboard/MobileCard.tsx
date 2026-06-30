"use client";

import { LeaderboardKol } from "@/types";
import { Button } from "@/components/ui/button";
import AccuracyBadge from "./AccuracyBadge";
import RoiBadge from "./RoiBadge";

interface Props {
  kol: LeaderboardKol;
  onView: (kol: LeaderboardKol) => void;
}

export default function MobileCard({ kol, onView }: Props) {
  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-center gap-3">
        <img
          src={kol.avatar}
          alt={kol.name}
          className="h-14 w-14 rounded-full border object-cover"
        />

        <div className="flex-1">
          <h3 className="font-semibold">{kol.name}</h3>

          <p className="text-sm text-muted-foreground">
            @{kol.handle}
          </p>
        </div>

        <span className="text-lg font-bold text-primary">
          #{kol.rank}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        <div>
          <p className="text-xs text-muted-foreground">
            Accuracy
          </p>

          <div className="mt-1 flex justify-center">
            <AccuracyBadge accuracy={kol.accuracy} />
          </div>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">
            Avg ROI
          </p>

          <div className="mt-1 flex justify-center">
            <RoiBadge roi={kol.averageROI} />
          </div>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">
            Signals
          </p>

          <p className="mt-1 font-bold">
            {kol.totalSignals}
          </p>
        </div>
      </div>

      <Button
        className="mt-5 w-full"
        onClick={() => onView(kol)}
      >
        View Details
      </Button>
    </div>
  );
}