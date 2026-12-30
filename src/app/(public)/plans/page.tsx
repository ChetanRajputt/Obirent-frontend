import type { Metadata } from "next";
import { Container, Typography } from "@mui/material";
import { PlansCatalog } from "@/features/plans/components/PlansCatalog";

export const metadata: Metadata = { title: "Subscription plans" };

export default function PlansPage() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        Subscription plans
      </Typography>
      <Typography color="text.secondary" sx={{ mb: { xs: 3, md: 4 } }}>
        Choose a plan to activate it immediately. Online payments will be added later.
      </Typography>
      <PlansCatalog />
    </Container>
  );
}