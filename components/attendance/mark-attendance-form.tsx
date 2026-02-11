"use client"

import React from "react"

import { useState } from "react"
import useSWR, { useSWRConfig } from "swr"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { fetcher } from "@/lib/fetcher"
import type { Employee } from "@/lib/types"

export function MarkAttendanceForm() {
  const { mutate } = useSWRConfig()
  const { data: employees, isLoading: loadingEmployees } = useSWR<Employee[]>(
    "/api/employees",
    fetcher
  )

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    employeeId: "",
    date: new Date().toISOString().split("T")[0],
    status: "",
  })

  function handleChange(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErrors({})

    const newErrors: Record<string, string> = {}
    if (!formData.employeeId) newErrors.employeeId = "Please select an employee"
    if (!formData.date) newErrors.date = "Please select a date"
    if (!formData.status) newErrors.status = "Please select a status"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const err = await res.json()
        toast.error(err.error || "Failed to mark attendance")
        return
      }

      const selectedEmployee = employees?.find(
        (e) => e.employeeId === formData.employeeId
      )
      toast.success(
        `Attendance marked as ${formData.status} for ${selectedEmployee?.fullName || formData.employeeId}.`
      )

      // Revalidate attendance data
      mutate("/api/attendance")
      mutate(`/api/attendance/${formData.employeeId}`)
      mutate("/api/dashboard")

      // Reset form status only, keep employee and date for quick batch marking
      setFormData((prev) => ({ ...prev, status: "" }))
    } catch {
      toast.error("Network error. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Mark Attendance</CardTitle>
        <CardDescription>
          Record daily attendance for an employee.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <div className="flex flex-col gap-2">
            <Label htmlFor="employee-select">Employee</Label>
            <Select
              value={formData.employeeId}
              onValueChange={(value) => handleChange("employeeId", value)}
              disabled={loadingEmployees}
            >
              <SelectTrigger
                id="employee-select"
                aria-invalid={!!errors.employeeId}
                aria-describedby={errors.employeeId ? "employee-error" : undefined}
              >
                <SelectValue
                  placeholder={
                    loadingEmployees ? "Loading employees..." : "Select an employee"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {employees?.map((emp) => (
                  <SelectItem key={emp.id} value={emp.employeeId}>
                    {emp.fullName} ({emp.employeeId})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.employeeId && (
              <p id="employee-error" className="text-xs text-destructive">
                {errors.employeeId}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="attendance-date">Date</Label>
            <Input
              id="attendance-date"
              type="date"
              value={formData.date}
              onChange={(e) => handleChange("date", e.target.value)}
              aria-invalid={!!errors.date}
              aria-describedby={errors.date ? "date-error" : undefined}
            />
            {errors.date && (
              <p id="date-error" className="text-xs text-destructive">
                {errors.date}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="attendance-status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value) => handleChange("status", value)}
            >
              <SelectTrigger
                id="attendance-status"
                aria-invalid={!!errors.status}
                aria-describedby={errors.status ? "status-error" : undefined}
              >
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Present">Present</SelectItem>
                <SelectItem value="Absent">Absent</SelectItem>
              </SelectContent>
            </Select>
            {errors.status && (
              <p id="status-error" className="text-xs text-destructive">
                {errors.status}
              </p>
            )}
          </div>

          <Button type="submit" disabled={isSubmitting} className="self-start">
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {isSubmitting ? "Marking..." : "Mark Attendance"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
