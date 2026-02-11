import { z } from "zod"

export const createEmployeeSchema = z.object({
  employeeId: z
    .string()
    .min(1, "Employee ID is required")
    .max(20, "Employee ID must be 20 characters or less")
    .regex(/^[A-Za-z0-9-]+$/, "Employee ID must be alphanumeric (hyphens allowed)"),
  fullName: z
    .string()
    .min(1, "Full name is required")
    .max(100, "Full name must be 100 characters or less"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email format"),
  department: z
    .string()
    .min(1, "Department is required")
    .max(50, "Department must be 50 characters or less"),
})

export const markAttendanceSchema = z.object({
  employeeId: z.string().min(1, "Employee ID is required"),
  date: z
    .string()
    .min(1, "Date is required")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
  status: z.enum(["Present", "Absent"], {
    errorMap: () => ({ message: "Status must be Present or Absent" }),
  }),
})

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>
export type MarkAttendanceInput = z.infer<typeof markAttendanceSchema>
