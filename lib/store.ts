import type { Employee, AttendanceRecord } from "./types"

// In-memory data store
// In production, replace with a proper database (PostgreSQL, MongoDB, etc.)
const employees: Employee[] = []
const attendanceRecords: AttendanceRecord[] = []

let employeeCounter = 0
let attendanceCounter = 0

function generateId(prefix: string, counter: number): string {
  return `${prefix}_${Date.now()}_${counter}`
}

// --- Employee Operations ---

export function getAllEmployees(): Employee[] {
  return [...employees].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export function getEmployeeByEmployeeId(employeeId: string): Employee | undefined {
  return employees.find((e) => e.employeeId === employeeId)
}

export function getEmployeeById(id: string): Employee | undefined {
  return employees.find((e) => e.id === id)
}

export function createEmployee(data: {
  employeeId: string
  fullName: string
  email: string
  department: string
}): Employee {
  employeeCounter++
  const employee: Employee = {
    id: generateId("emp", employeeCounter),
    employeeId: data.employeeId,
    fullName: data.fullName,
    email: data.email,
    department: data.department,
    createdAt: new Date().toISOString(),
  }
  employees.push(employee)
  return employee
}

export function deleteEmployee(id: string): boolean {
  const index = employees.findIndex((e) => e.id === id)
  if (index === -1) return false
  const employee = employees[index]
  employees.splice(index, 1)
  // Also delete all attendance records for this employee
  const attIndices: number[] = []
  for (let i = attendanceRecords.length - 1; i >= 0; i--) {
    if (attendanceRecords[i].employeeId === employee.employeeId) {
      attIndices.push(i)
    }
  }
  for (const i of attIndices) {
    attendanceRecords.splice(i, 1)
  }
  return true
}

export function employeeIdExists(employeeId: string): boolean {
  return employees.some((e) => e.employeeId === employeeId)
}

export function employeeEmailExists(email: string): boolean {
  return employees.some((e) => e.email.toLowerCase() === email.toLowerCase())
}

// --- Attendance Operations ---

export function getAttendanceByEmployee(employeeId: string): AttendanceRecord[] {
  return attendanceRecords
    .filter((a) => a.employeeId === employeeId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getAllAttendance(): AttendanceRecord[] {
  return [...attendanceRecords].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getAttendanceByDate(date: string): AttendanceRecord[] {
  return attendanceRecords.filter((a) => a.date === date)
}

export function markAttendance(data: {
  employeeId: string
  date: string
  status: "Present" | "Absent"
}): AttendanceRecord {
  // Check if attendance already exists for this employee on this date
  const existing = attendanceRecords.find(
    (a) => a.employeeId === data.employeeId && a.date === data.date
  )
  if (existing) {
    existing.status = data.status
    return existing
  }

  attendanceCounter++
  const record: AttendanceRecord = {
    id: generateId("att", attendanceCounter),
    employeeId: data.employeeId,
    date: data.date,
    status: data.status,
    createdAt: new Date().toISOString(),
  }
  attendanceRecords.push(record)
  return record
}

// --- Dashboard Operations ---

export function getDashboardSummary() {
  const today = new Date().toISOString().split("T")[0]
  const todayRecords = attendanceRecords.filter((a) => a.date === today)
  const departments = new Set(employees.map((e) => e.department))

  return {
    totalEmployees: employees.length,
    departments: departments.size,
    presentToday: todayRecords.filter((a) => a.status === "Present").length,
    absentToday: todayRecords.filter((a) => a.status === "Absent").length,
  }
}

export function getDepartmentList(): string[] {
  return [...new Set(employees.map((e) => e.department))].sort()
}
