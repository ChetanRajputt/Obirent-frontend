import type { Metadata } from "next";
import { Button, Container, Stack, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { MyListings } from "@/features/products/my-listings/MyListings";

export const metadata: Metadata = { title: "My listings" };

type PageProps = { searchParams: Promise<{ created?: string }> };

export default async function MyListingsPage({ searchParams }: PageProps) {
  const { created } = await searchParams;

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
          My listings
        </Typography>
        <Button href="/dashboard/listings/new" variant="contained" startIcon={<AddIcon />}>
          Add item
        </Button>
      </Stack>
      <MyListings justCreated={created === "1"} />
    </Container>
  );
}