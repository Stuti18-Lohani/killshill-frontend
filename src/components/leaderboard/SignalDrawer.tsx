"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import { LeaderboardKol } from "@/types";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kol: LeaderboardKol | null;
}

export default function SignalDrawer({
  open,
  onOpenChange,
  kol,
}: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
        {!kol ? null : (
          <>
            <SheetHeader>
              <div className="flex items-center gap-4">
                <img
                  src={kol.avatar}
                  alt={kol.name}
                  className="h-16 w-16 rounded-full border"
                />

                <div>
                  <SheetTitle>{kol.name}</SheetTitle>

                  <p className="text-sm text-muted-foreground">
                    @{kol.handle}
                  </p>
                </div>
              </div>
            </SheetHeader>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="rounded-lg border p-3">
                <p className="text-xs text-muted-foreground">
                  Accuracy
                </p>

                <p className="mt-1 text-lg font-bold">
                  {kol.accuracy.toFixed(1)}%
                </p>
              </div>

              <div className="rounded-lg border p-3">
                <p className="text-xs text-muted-foreground">
                  Avg ROI
                </p>

                <p className="mt-1 text-lg font-bold text-green-500">
                  {kol.averageROI.toFixed(2)}%
                </p>
              </div>

              <div className="rounded-lg border p-3">
                <p className="text-xs text-muted-foreground">
                  Signals
                </p>

                <p className="mt-1 text-lg font-bold">
                  {kol.totalSignals}
                </p>
              </div>
            </div>

            <Separator className="my-6" />

            <h3 className="mb-4 font-semibold">
              Trading Signals
            </h3>

            <div className="space-y-4">
              {kol.signals.map((signal) => (
                <div
                  key={signal.id}
                  className="rounded-xl border p-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">
                        {signal.symbol}
                      </h4>

                      <p className="text-sm text-muted-foreground">
                        {new Date(
                          signal.created_at
                        ).toLocaleString()}
                      </p>
                    </div>

                    <Badge>
                      {signal.direction}
                    </Badge>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      Entry
                      <p className="font-semibold">
                        {signal.entry_price}
                      </p>
                    </div>

                    <div>
                      Target
                      <p className="font-semibold">
                        {signal.target_price}
                      </p>
                    </div>

                    <div>
                      Stop Loss
                      <p className="font-semibold">
                        {signal.stop_loss}
                      </p>
                    </div>

                    <div>
                      ROI
                      <p className="font-semibold text-green-500">
                        {signal.roi}%
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant="outline"
                    className="mt-4"
                  >
                    {signal.status}
                  </Badge>
                </div>
              ))}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}