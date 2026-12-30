"use client";

import { Alert, Button, Container, Skeleton, Stack, Typography } from "@mui/material";
import { use } from "react";
import { ProductForm } from "@/features/products/components/form/ProductForm";
import { useGetManagedProductQuery } from "@/features/products/api/productsApi";

export default function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, isLoading, isError, refetch } = useGetManagedProductQuery(id);

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }} gutterBottom>
        Edit listing
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Update your item details and photos.
      </Typography>
      {isLoading ? (
        <Stack spacing={2}><Skeleton height={80} /><Skeleton height={240} /></Stack>
      ) : isError || !data ? (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={refetch}>Retry</Button>}>
          We couldn&apos;t load this listing. It may have been deleted or may not belong to your account.
        </Alert>
      ) : (
        <ProductForm initialProduct={data} />
      )}
    </Container>
  );
}
