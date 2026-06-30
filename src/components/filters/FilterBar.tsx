"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface FilterBarProps {
  search: string;
  minAccuracy: number;
  onSearchChange: (value: string) => void;
  onAccuracyChange: (value: number) => void;
  onClear: () => void;
}

export default function FilterBar({
  search,
  minAccuracy,
  onSearchChange,
  onAccuracyChange,
  onClear,
}: FilterBarProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-xl border p-4 md:flex-row md:items-center">
      <Input
        placeholder="Search by name or handle..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="md:max-w-sm"
      />

      <Select
        value={String(minAccuracy)}
        onValueChange={(value) => onAccuracyChange(Number(value))}
      >
        <SelectTrigger className="w-[220px]">
          <SelectValue placeholder="Minimum Accuracy" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="0">All Accuracy</SelectItem>
          <SelectItem value="50">50%+</SelectItem>
          <SelectItem value="60">60%+</SelectItem>
          <SelectItem value="70">70%+</SelectItem>
          <SelectItem value="80">80%+</SelectItem>
          <SelectItem value="90">90%+</SelectItem>
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        onClick={onClear}
      >
        Clear Filters
      </Button>
    </div>
  );
}