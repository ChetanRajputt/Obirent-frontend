"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IconButton, InputBase, Paper } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { toSearchParams } from "@/features/products/filters";
import { useAppSelector } from "@/store/hooks";

interface SearchBarProps {
  size?: "default" | "large";
  placeholder?: string;
}

export function SearchBar({ size = "default", placeholder = "Search cameras, tools, vehicles…" }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const isLarge = size === "large";

  const city = useAppSelector((state) => state.location.city);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    const params = toSearchParams({ q: q || undefined, city: city ?? undefined }).toString();
    router.push(`${q ? "/search" : "/products"}${params ? `?${params}` : ""}`);
  };

  return (
    <Paper
      component="form"
      role="search"
      variant="outlined"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        pl: { xs: 1.5, sm: 2 },
        pr: 1,
        width: "100%",
        height: isLarge ? { xs: 56, sm: 64 } : 44,
        borderRadius: "12px",
        bgcolor: "background.paper",
        transition: "border-color 160ms ease, box-shadow 160ms ease",
        "&:hover": { borderColor: "text.secondary" },
        "&:focus-within": {
          borderColor: "primary.main",
          boxShadow: (theme) => `0 0 0 3px ${theme.palette.primary.main}26`,
        },
      }}
    >
      <InputBase
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        slotProps={{ input: { "aria-label": "Search products" } }}
        sx={{
          flex: 1,
          minWidth: 0,
          height: "100%",
          fontSize: isLarge ? { xs: 16, sm: 18 } : 15,
          "& input": {
            height: "100%",
            boxSizing: "border-box",
            padding: 0,
            lineHeight: 1.5,
            "&::placeholder": { color: "text.secondary", opacity: 1 },
          },
        }}
      />
      <IconButton
        type="submit"
        color="primary"
        aria-label="Search"
        sx={{ flexShrink: 0, width: 44, height: 44, borderRadius: "8px" }}
      >
        <SearchIcon />
      </IconButton>
    </Paper>
  );
}