export interface Employee {
  id: string
  employeeId: string
  fullName: string
  email: string
  department: string
  createdAt: string
}

export interface AttendanceRecord {
  id: string
  employeeId: string
  date: string
  status: "Present" | "Absent"
  createdAt: string
}

export interface ApiError {
  error: string
  details?: string[]
}

export interface DashboardSummary {
  totalEmployees: number
  departments: number
  presentToday: number
  absentToday: number
}
