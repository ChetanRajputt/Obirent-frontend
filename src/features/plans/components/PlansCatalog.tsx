"use client";

import { useState } from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Alert, Box, Button, Card, CardActions, CardContent, Chip, CircularProgress, Stack, Typography } from "@mui/material";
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
      <Box
        sx={{
          display: "grid",
          gap: { xs: 2, md: 3 },
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          alignItems: "stretch",
        }}
      >
        {data.map((plan) => {
          const isCurrentPlan = subscription?.plan.id === plan.id;

          return (
            <Card
              key={plan.id}
              variant="outlined"
              sx={{
                display: "flex",
                flexDirection: "column",
                minHeight: 330,
                borderRadius: 3,
                borderColor: isCurrentPlan ? "primary.main" : "divider",
                bgcolor: isCurrentPlan ? "primary.50" : "background.paper",
                boxShadow: isCurrentPlan ? 3 : 1,
              }}
            >
              <CardContent sx={{ p: { xs: 2.5, sm: 3 }, flex: 1 }}>
                <Stack spacing={2.5}>
                  <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", gap: 1 }}>
                    <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                      {plan.name}
                    </Typography>
                    {isCurrentPlan && <Chip size="small" color="primary" label="Current plan" />}
                  </Stack>

                  <Typography color="text.secondary" sx={{ minHeight: { sm: 48 } }}>
                    {plan.description}
                  </Typography>

                  <Box>
                    <Typography component="span" variant="h3" sx={{ fontWeight: 700, letterSpacing: "-0.04em" }}>
                      ₹{plan.price}
                    </Typography>
                    <Typography component="span" color="text.secondary" sx={{ ml: 1 }}>
                      / {plan.durationDays} days
                    </Typography>
                  </Box>

                  <Stack spacing={1.25}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <CheckCircleIcon color="primary" fontSize="small" />
                      <Typography>Up to {plan.listingLimit} active listings</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <CheckCircleIcon color="primary" fontSize="small" />
                      <Typography>Plan activates immediately</Typography>
                    </Stack>
                  </Stack>
                </Stack>
              </CardContent>

              <CardActions sx={{ px: { xs: 2.5, sm: 3 }, pb: { xs: 2.5, sm: 3 }, pt: 0 }}>
                {!user && !sessionLoading ? (
                  <Button href="/login?next=%2Fplans" variant="contained" fullWidth>
                    Sign in to select
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    fullWidth
                    disabled={sessionLoading || subscriptionLoading || subscriptionError || Boolean(subscription) || subscribeState.isLoading}
                    onClick={() => void selectPlan(plan.id)}
                  >
                    {isCurrentPlan ? "Current plan" : subscription ? "Plan already active" : subscribeState.isLoading ? "Activating…" : "Select plan"}
                  </Button>
                )}
              </CardActions>
            </Card>
          );
        })}
      </Box>
    </Stack>
  );
}
