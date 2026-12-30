import type { Metadata } from "next";
import { Typography } from "@mui/material";
import { PlansCatalog } from "@/features/plans/components/PlansCatalog";

export const metadata: Metadata = { title: "Subscription plans" };

export default function PlansPage() {
  return (
    <>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>Subscription plans</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Choose a plan to activate it immediately. Online payments will be added later.
      </Typography>
      <PlansCatalog />
    </>
  );
}