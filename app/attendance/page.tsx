import { PageHeader } from "@/components/layout/page-header"
import { MarkAttendanceForm } from "@/components/attendance/mark-attendance-form"
import { AttendanceTable } from "@/components/attendance/attendance-table"

export default function AttendancePage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Attendance"
        description="Mark and view daily attendance records for employees."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <MarkAttendanceForm />
        </div>
        <div className="lg:col-span-2">
          <AttendanceTable />
        </div>
      </div>
    </div>
  )
}
