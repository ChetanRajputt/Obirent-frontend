import type { Metadata } from "next";
import { Link as MuiLink } from "@mui/material";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { safeRedirect } from "@/features/auth/utils/safeRedirect";

export const metadata: Metadata = { title: "Create account", robots: { index: false } };

type PageProps = { searchParams: Promise<{ next?: string | string[] }> };

export default async function RegisterPage({ searchParams }: PageProps) {
  const { next } = await searchParams;
  const destination = safeRedirect(Array.isArray(next) ? next[0] : next);

  return (
    <AuthCard
      title="Create your account"
      subtitle="Rent items from people near you, or list your own."
      footer={
        <>
          Already have an account?{" "}
          <MuiLink href={`/login?next=${encodeURIComponent(destination)}`}>Log in</MuiLink>
        </>
      }
    >
      <RegisterForm next={destination} />
    </AuthCard>
  );
}