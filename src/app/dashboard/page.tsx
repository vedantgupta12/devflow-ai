import WelcomeSection from "@/components/dashboard/Welcome";
import QuickActionsSection from "@/components/dashboard/QuickActions";
import RecentPrompts from "@/components/dashboard/RecentPrompts";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <WelcomeSection />

      <QuickActionsSection />

      <RecentPrompts />
    </main>
  );
}