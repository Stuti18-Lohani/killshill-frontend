"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";

import { LeaderboardKol } from "@/types";

import { Button } from "@/components/ui/button";

import AccuracyBadge from "./AccuracyBadge";
import RoiBadge from "./RoiBadge";

export const getColumns = (
  onView: (kol: LeaderboardKol) => void
): ColumnDef<LeaderboardKol>[] => [
  {
    accessorKey: "rank",
    header: "#",
    cell: ({ row }) => (
      <div className="font-bold text-center">
        #{row.original.rank}
      </div>
    ),
  },

  {
    accessorKey: "name",
    header: "KOL",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <img
          src={row.original.avatar}
          alt={row.original.name}
          className="h-10 w-10 rounded-full border object-cover"
        />

        <div>
          <p className="font-medium">
            {row.original.name}
          </p>

          <p className="text-xs text-muted-foreground">
            {row.original.handle}
          </p>
        </div>
      </div>
    ),
  },

  {
    accessorKey: "accuracy",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() =>
          column.toggleSorting(
            column.getIsSorted() === "asc"
          )
        }
      >
        Accuracy
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <AccuracyBadge accuracy={row.original.accuracy} />
    ),
  },

  {
    accessorKey: "averageROI",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() =>
          column.toggleSorting(
            column.getIsSorted() === "asc"
          )
        }
      >
        Avg ROI
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <RoiBadge roi={row.original.averageROI} />
    ),
  },

  {
    accessorKey: "totalSignals",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() =>
          column.toggleSorting(
            column.getIsSorted() === "asc"
          )
        }
      >
        Signals
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },

  {
    accessorKey: "lastSignal",
    header: "Last Signal",
    cell: ({ row }) => (
      <span>
        {new Date(
          row.original.lastSignal
        ).toLocaleDateString()}
      </span>
    ),
  },

  {
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <Button
        size="sm"
        onClick={() => onView(row.original)}
      >
        View
      </Button>
    ),
  },
];