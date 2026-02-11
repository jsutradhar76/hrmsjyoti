import Link from "next/link"
import { Plus } from "lucide-react"
import { PageHeader } from "@/components/layout/page-header"
import { EmployeeTable } from "@/components/employees/employee-table"
import { Button } from "@/components/ui/button"

export default function EmployeesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Employees"
        description="Manage your organization's employee records."
        action={
          <Button asChild>
            <Link href="/employees/new">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Employee
            </Link>
          </Button>
        }
      />
      <EmployeeTable />
    </div>
  )
}
