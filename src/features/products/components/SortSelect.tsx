"use client";

import { MenuItem, TextField } from "@mui/material";
import { SORT_OPTIONS, type SortOption } from "../filters";

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <TextField
      select
      label="Sort by"
      value={value}
      onChange={(e) => onChange(e.target.value as SortOption)}
      sx={{ minWidth: 190, width: "auto" }}
    >
      {SORT_OPTIONS.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  );
}