import { PageHeader } from "@/components/layout/page-header"
import { SummaryCards } from "@/components/dashboard/summary-cards"
import { RecentEmployees } from "@/components/dashboard/recent-employees"
import { RecentAttendance } from "@/components/dashboard/recent-attendance"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard"
        description="Overview of your HR management system."
      />
      <SummaryCards />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentEmployees />
        <RecentAttendance />
      </div>
    </div>
  )
}
