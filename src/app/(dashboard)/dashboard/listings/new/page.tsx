import type { Metadata } from "next";
import { Container, Typography } from "@mui/material";
import { ProductForm } from "@/features/products/components/form/ProductForm";

export const metadata: Metadata = { title: "Add new item", robots: { index: false } };

export default function NewListingPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }} gutterBottom>
        Add a new item
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Fill in the details below to list your item for rent.
      </Typography>
      <ProductForm />
    </Container>
  );
}
