"use client";

import { toast } from "sonner";
import { RotateCw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface HeaderProps {
  totalKols: number;
  onRefresh: () => Promise<void> | void;
  loading?: boolean;
}

export default function Header({
  totalKols,
  onRefresh,
  loading = false,
}: HeaderProps) {
  const handleRefresh = async () => {
    try {
      await onRefresh();

      toast.success("Leaderboard refreshed successfully!");
    } catch {
      toast.error("Failed to refresh leaderboard.");
    }
  };

  return (
    <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">
          Killshill KOL Leaderboard
        </h1>

        <p className="mt-2 text-muted-foreground">
          Monitor crypto KOL performance and trading signals
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          Total KOLs:{" "}
          <span className="font-semibold">{totalKols}</span>
        </p>
      </div>

      <Button
        onClick={handleRefresh}
        disabled={loading}
        className="min-w-32 shadow-lg"
      >
        <RotateCw
          className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""
            }`}
        />

        {loading ? "Refreshing..." : "Refresh"}
      </Button>
    </header>
  );
}