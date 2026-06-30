import { create } from "zustand";

import { LeaderboardKol } from "@/types";
import { fetchKols, fetchSignals } from "@/services/api";
import { transformData } from "@/utils/transformData";

interface KolStore {
  leaderboard: LeaderboardKol[];

  loading: boolean;

  error: string | null;

  search: string;

  minAccuracy: number;

  fetchData: () => Promise<void>;

  setSearch: (value: string) => void;

  setMinAccuracy: (value: number) => void;

  clearFilters: () => void;
}

export const useKolStore = create<KolStore>((set) => ({
  leaderboard: [],

  loading: false,

  error: null,

  search: "",

  minAccuracy: 0,

  fetchData: async () => {
    try {
      set({
        loading: true,
        error: null,
      });

      const kols = await fetchKols();

      const signals = await fetchSignals();

      const leaderboard = transformData(kols, signals);

      set({
        leaderboard,
        loading: false,
      });
    } catch (error) {
      console.error(error);

      set({
        loading: false,
        error: "Failed to fetch data",
      });
    }
  },

  setSearch: (value) =>
    set({
      search: value,
    }),

  setMinAccuracy: (value) =>
    set({
      minAccuracy: value,
    }),

  clearFilters: () =>
    set({
      search: "",
      minAccuracy: 0,
    }),
}));