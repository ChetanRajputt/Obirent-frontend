"use client";

import { Alert, Box, Card, CardActionArea, Skeleton, Typography } from "@mui/material";
import { PageSection } from "@/components/ui/PageSection";
import { useGetCategoriesQuery } from "../api/productsApi";
import { categoryIcons } from "../categoryIcons";

export function CategoryGrid() {
  const { data, isLoading, isError } = useGetCategoriesQuery();

  return (
    <PageSection title="Browse by category" action={{ label: "All products", href: "/products" }}>
      {isError ? (
        <Alert severity="error">We couldn&apos;t load categories.</Alert>
      ) : (
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(4, 1fr)", lg: "repeat(8, 1fr)" },
          }}
        >
          {isLoading
            ? Array.from({ length: 8 }, (_, i) => <Skeleton key={i} variant="rounded" height={112} />)
            : data?.map((category) => {
                const Icon = categoryIcons[category.icon];
                return (
                  <Card key={category.id}>
                    <CardActionArea
                      href={`/products?category=${category.slug}`}
                      sx={{
                        p: 2,
                        minHeight: 112,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 1,
                      }}
                    >
                      <Icon color="primary" fontSize="large" />
                      <Typography variant="body2" align="center" sx={{ fontWeight: 600 }}>
                        {category.name}
                      </Typography>
                    </CardActionArea>
                  </Card>
                );
              })}
        </Box>
      )}
    </PageSection>
  );
}