"use client";

import { useEffect, useState } from "react";

import Header from "@/components/layout/Header";
import FilterBar from "@/components/filters/FilterBar";
import LeaderboardTable from "@/components/leaderboard/LeaderboardTable";
import SignalDrawer from "@/components/leaderboard/SignalDrawer";
import LoadingSkeleton from "@/components/leaderboard/LoadingSkeleton";
import MobileCard from "@/components/leaderboard/MobileCard";

import { useKolStore } from "@/store/useKolStore";
import { LeaderboardKol } from "@/types";

export default function Home() {
  const {
    leaderboard,
    loading,
    error,
    fetchData,
    search,
    minAccuracy,
    setSearch,
    setMinAccuracy,
    clearFilters,
  } = useKolStore();

  const [selectedKol, setSelectedKol] =
    useState<LeaderboardKol | null>(null);

  const [drawerOpen, setDrawerOpen] =
    useState(false);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filteredLeaderboard = leaderboard.filter((kol) => {
    const matchesSearch =
      kol.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      kol.handle
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesAccuracy =
      kol.accuracy >= minAccuracy;

    return matchesSearch && matchesAccuracy;
  });

  if (loading) {
    return (
      <main className="min-h-screen bg-backgrounde">
        <div className="container mx-auto px-6 py-8">
          <Header
            totalKols={0}
            onRefresh={fetchData}
            loading={loading}
          />

          <LoadingSkeleton />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-6 py-8">
        <Header
          totalKols={filteredLeaderboard.length}
          onRefresh={fetchData}
          loading={loading}
        />

        <FilterBar
          search={search}
          minAccuracy={minAccuracy}
          onSearchChange={setSearch}
          onAccuracyChange={setMinAccuracy}
          onClear={clearFilters}
        />

        {error ? (
          <div className="mt-8 rounded-lg border border-red-500 p-8 text-center text-red-500">
            {error}
          </div>
        ) : (
          <>
            {filteredLeaderboard.length === 0 ? (
              <div className="rounded-xl border border-dashed py-16 text-center">
                <h2 className="text-xl font-semibold">
                  No KOLs Found
                </h2>

                <p className="mt-2 text-muted-foreground">
                  Try changing your search or accuracy filter.
                </p>
              </div>
            ) : (
              <>

                <div className="hidden md:block">
                  <LeaderboardTable
                    data={filteredLeaderboard}
                    onView={(kol) => {
                      setSelectedKol(kol);
                      setDrawerOpen(true);
                    }}
                  />
                </div>


                <div className="space-y-4 md:hidden">
                  {filteredLeaderboard.map((kol) => (
                    <MobileCard
                      key={kol.id}
                      kol={kol}
                      onView={(selectedKol) => {
                        setSelectedKol(selectedKol);
                        setDrawerOpen(true);
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}

        <SignalDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          kol={selectedKol}
        />
      </div>
    </main>
  );
}