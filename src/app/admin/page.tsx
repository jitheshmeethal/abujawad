import DashboardShell from "@/components/layout/DashboardShell";
import StatsGrid from "@/components/dashboard/StatsGrid";
import SalesChart from "@/components/dashboard/SalesChart";
import TopProducts from "@/components/dashboard/TopProducts";
import RecentOrders from "@/components/dashboard/RecentOrders";

export default function Home() {
  return (
    <DashboardShell>
      <StatsGrid />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SalesChart />
        <TopProducts />
      </div>
      <RecentOrders />
    </DashboardShell>
  );
}
