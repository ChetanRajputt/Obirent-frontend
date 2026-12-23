"use client";

import { useState } from "react";
import { Button, Menu, MenuItem } from "@mui/material";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { LOCATIONS } from "@/config/locations";
import { setCity } from "@/features/location/locationSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { usePathname, useRouter } from "next/navigation";

export function LocationSelector() {
  const dispatch = useAppDispatch();
  const city = useAppSelector((state) => state.location.city);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  const LISTING_PATHS = ["/products", "/search"];

  const pathname = usePathname();
  const router = useRouter();

  const select = (value: string | null) => {
    dispatch(setCity(value));
    setAnchor(null);

    if (LISTING_PATHS.includes(pathname)) {
      // Read the live query string in the event handler. useSearchParams() would force a Suspense boundary on every page.
      const params = new URLSearchParams(window.location.search);
      if (value) params.set("city", value);
      else params.delete("city");
      params.delete("page");
      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname);
    }
  };

  return (
    <>
      <Button
        color="inherit"
        startIcon={<PlaceOutlinedIcon />}
        endIcon={<ExpandMoreIcon />}
        onClick={(e) => setAnchor(e.currentTarget)}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
        sx={{ color: "text.primary" }}
      >
        {city ?? "All locations"}
      </Button>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        <MenuItem selected={city === null} onClick={() => select(null)}>
          All locations
        </MenuItem>
        {LOCATIONS.map((name) => (
          <MenuItem key={name} selected={city === name} onClick={() => select(name)}>
            {name}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}