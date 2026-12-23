import type { Metadata } from "next";
import { Link as MuiLink } from "@mui/material";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { safeRedirect } from "@/features/auth/utils/safeRedirect";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

type PageProps = { searchParams: Promise<{ next?: string | string[] }> };

export default async function LoginPage({ searchParams }: PageProps) {
  const { next } = await searchParams;
  const destination = safeRedirect(Array.isArray(next) ? next[0] : next);

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to contact owners and manage your listings."
      footer={
        <>
          New to Obirent?{" "}
          <MuiLink href={`/register?next=${encodeURIComponent(destination)}`}>Create an account</MuiLink>
        </>
      }
    >
      <LoginForm next={destination} />
    </AuthCard>
  );
}