import { NextResponse } from "next/server"
import { getAttendanceByEmployee, getEmployeeByEmployeeId } from "@/lib/store"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ employeeId: string }> }
) {
  try {
    const { employeeId } = await params

    const employee = getEmployeeByEmployeeId(employeeId)
    if (!employee) {
      return NextResponse.json(
        { error: "Employee not found" },
        { status: 404 }
      )
    }

    const records = getAttendanceByEmployee(employeeId)
    return NextResponse.json(records)
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch attendance records" },
      { status: 500 }
    )
  }
}
