import { SiteShell } from "@/components/layout/SiteShell";
import { RequireAuth } from "@/features/auth/components/RequireAuth";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth>
      <SiteShell>{children}</SiteShell>
    </RequireAuth>
  );
}