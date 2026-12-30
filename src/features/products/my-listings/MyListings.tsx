"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, Button, Paper, Skeleton, Snackbar, Stack, Typography } from "@mui/material";
import { useGetMyProductsQuery } from "../api/productsApi";
import { useGetMySubscriptionQuery } from "@/features/plans/api/plansApi";
import { ListingRow } from "./ListingRow";

export function MyListings({ justCreated }: { justCreated: boolean }) {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useGetMyProductsQuery();
  const { data: subscription, isLoading: subscriptionLoading, isError: subscriptionError } = useGetMySubscriptionQuery();
  const [noticeOpen, setNoticeOpen] = useState(justCreated);

  // Remove ?created=1 so a refresh doesn't show the notice again.
  useEffect(() => {
    if (justCreated) router.replace("/dashboard/listings");
  }, [justCreated, router]);

  let content: React.ReactNode;

  if (isLoading) {
    content = (
      <Stack spacing={1.5} aria-busy="true">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} variant="rounded" height={96} />
        ))}
      </Stack>
    );
  } else if (isError) {
    content = (
      <Alert severity="error" action={<Button color="inherit" size="small" onClick={refetch}>Retry</Button>}>
        We couldn&apos;t load your listings.
      </Alert>
    );
  } else if (!data?.length) {
    content = (
      <Paper variant="outlined" sx={{ p: { xs: 4, md: 8 }, textAlign: "center" }}>
        <Typography variant="h6" gutterBottom>
          You haven&apos;t listed anything yet
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          List an item you own and start earning from it.
        </Typography>
        <Button href="/dashboard/listings/new" variant="contained">
          Add your first item
        </Button>
      </Paper>
    );
  } else {
    content = (
      <Stack component="ul" spacing={1.5} sx={{ listStyle: "none", m: 0, p: 0 }}>
        {data.map((listing) => (
          <ListingRow key={listing.id} listing={listing} />
        ))}
      </Stack>
    );
  }

  return (
    <>
      {!subscriptionLoading && !subscription && !subscriptionError && (
        <Alert severity="warning" sx={{ mb: 2 }} action={<Button color="inherit" href="/plans">Choose a plan</Button>}>
          Your listings are hidden until you have an active plan.
        </Alert>
      )}
      {subscriptionError && (
        <Alert severity="error" sx={{ mb: 2 }}>Your subscription status couldn&apos;t be loaded.</Alert>
      )}
      {content}
      <Snackbar
        open={noticeOpen}
        autoHideDuration={4000}
        onClose={(_, reason) => reason !== "clickaway" && setNoticeOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" onClose={() => setNoticeOpen(false)}>
          Your listing has been published.
        </Alert>
      </Snackbar>
    </>
  );
}