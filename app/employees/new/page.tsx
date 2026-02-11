import { PageHeader } from "@/components/layout/page-header"
import { AddEmployeeForm } from "@/components/employees/add-employee-form"

export default function NewEmployeePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Add New Employee"
        description="Create a new employee record in the system."
      />
      <AddEmployeeForm />
    </div>
  )
}
