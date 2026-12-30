"use client";

import { useState } from "react";
import { Alert, Box, Button, Card, CardActions, CardContent, CircularProgress, Stack, Typography } from "@mui/material";
import { useSession } from "@/features/auth/hooks/useSession";
import { getErrorMessage } from "@/utils/apiError";
import { useGetMySubscriptionQuery, useGetPlansQuery, useSubscribeToPlanMutation } from "../api/plansApi";

export function PlansCatalog() {
  const { data, isLoading, isError, refetch } = useGetPlansQuery();
  const { user, isLoading: sessionLoading } = useSession();
  const { data: subscription, isLoading: subscriptionLoading, isError: subscriptionError } = useGetMySubscriptionQuery(undefined, { skip: !user });
  const [subscribeToPlan, subscribeState] = useSubscribeToPlanMutation();
  const [actionError, setActionError] = useState<string | null>(null);

  if (isLoading) {
    return <Box sx={{ display: "grid", placeItems: "center", py: 6 }}><CircularProgress /></Box>;
  }
  if (isError) {
    return <Alert severity="error" action={<Button color="inherit" size="small" onClick={refetch}>Retry</Button>}>Plans couldn&apos;t be loaded.</Alert>;
  }
  if (!data?.length) {
    return <Alert severity="info">There are no active plans right now.</Alert>;
  }

  const selectPlan = async (planId: string) => {
    setActionError(null);
    try {
      await subscribeToPlan(planId).unwrap();
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  };

  return (
    <Stack spacing={2}>
      {actionError && <Alert severity="error">{actionError}</Alert>}
      {subscriptionError && user && <Alert severity="error">Your current plan couldn&apos;t be loaded. Refresh and try again.</Alert>}
      {subscription && (
        <Alert severity="success">
          Active plan: {subscription.plan.name}. Expires {new Date(subscription.expiresAt).toLocaleDateString()}.
        </Alert>
      )}
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" } }}>
        {data.map((plan) => (
          <Card key={plan.id} variant="outlined">
            <CardContent>
              <Stack spacing={1.5}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>{plan.name}</Typography>
                <Typography color="text.secondary">{plan.description}</Typography>
                <Typography variant="h4" color="primary.main">₹{plan.price}</Typography>
                <Typography>{plan.durationDays} days</Typography>
                <Typography>Up to {plan.listingLimit} active listings</Typography>
                <Typography variant="body2" color="text.secondary">Plan activates immediately. Payment isn&apos;t enabled yet.</Typography>
              </Stack>
            </CardContent>
            <CardActions>
              {!user && !sessionLoading ? (
                <Button href="/login?next=%2Fplans">Sign in to select</Button>
              ) : (
                <Button
                  variant="contained"
                  disabled={sessionLoading || subscriptionLoading || subscriptionError || Boolean(subscription) || subscribeState.isLoading}
                  onClick={() => void selectPlan(plan.id)}
                >
                  {subscription?.plan.id === plan.id ? "Current plan" : subscription ? "Plan already active" : subscribeState.isLoading ? "Activating…" : "Select plan"}
                </Button>
              )}
            </CardActions>
          </Card>
        ))}
      </Box>
    </Stack>
  );
}
