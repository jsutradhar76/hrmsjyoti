import { NextResponse } from "next/server"
import {
  getAllAttendance,
  markAttendance,
  getAttendanceByDate,
  getEmployeeByEmployeeId,
} from "@/lib/store"
import { markAttendanceSchema } from "@/lib/validators"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const date = searchParams.get("date")

    if (date) {
      const records = getAttendanceByDate(date)
      return NextResponse.json(records)
    }

    const records = getAllAttendance()
    return NextResponse.json(records)
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch attendance records" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = markAttendanceSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.errors.map((e) => e.message),
        },
        { status: 400 }
      )
    }

    const { employeeId, date, status } = parsed.data

    const employee = getEmployeeByEmployeeId(employeeId)
    if (!employee) {
      return NextResponse.json(
        { error: "Employee not found" },
        { status: 404 }
      )
    }

    const record = markAttendance({ employeeId, date, status })
    return NextResponse.json(record, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: "Failed to mark attendance" },
      { status: 500 }
    )
  }
}
