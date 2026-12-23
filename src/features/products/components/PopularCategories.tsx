"use client";

import { Box, Button, Skeleton, Typography } from "@mui/material";
import { useGetCategoriesQuery } from "../api/productsApi";

export function PopularCategories() {
  const { data, isLoading } = useGetCategoriesQuery(); // same cache entry as CategoryGrid: one request
  const popular = data?.filter((c) => c.isPopular);

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        columnGap: 1,
        rowGap: 1,
        mt: 2.5,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        Popular:
      </Typography>
      {isLoading
        ? Array.from({ length: 4 }, (_, i) => <Skeleton key={i} width={80} height={32} />)
        : popular?.map((c) => (
            <Button
              key={c.id}
              href={`/products?category=${c.slug}`}
              size="small"
              variant="outlined"
              color="inherit"
              sx={{ borderRadius: 99, minHeight: 38, px: 1.5, borderColor: "text.primary" }}
            >
              {c.name}
            </Button>
          ))}
    </Box>
  );
}