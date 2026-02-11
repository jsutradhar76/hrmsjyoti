import { NextResponse } from "next/server"
import {
  getAllEmployees,
  createEmployee,
  employeeIdExists,
  employeeEmailExists,
} from "@/lib/store"
import { createEmployeeSchema } from "@/lib/validators"

export async function GET() {
  try {
    const employees = getAllEmployees()
    return NextResponse.json(employees)
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch employees" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = createEmployeeSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.errors.map((e) => e.message),
        },
        { status: 400 }
      )
    }

    const { employeeId, fullName, email, department } = parsed.data

    if (employeeIdExists(employeeId)) {
      return NextResponse.json(
        { error: "An employee with this ID already exists" },
        { status: 409 }
      )
    }

    if (employeeEmailExists(email)) {
      return NextResponse.json(
        { error: "An employee with this email already exists" },
        { status: 409 }
      )
    }

    const employee = createEmployee({ employeeId, fullName, email, department })
    return NextResponse.json(employee, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: "Failed to create employee" },
      { status: 500 }
    )
  }
}
