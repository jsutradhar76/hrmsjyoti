"use client"

import { useState } from "react"
import useSWR from "swr"
import { CalendarCheck, Search } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { fetcher } from "@/lib/fetcher"
import type { AttendanceRecord, Employee } from "@/lib/types"

export function AttendanceTable() {
  const [dateFilter, setDateFilter] = useState("")
  const [employeeFilter, setEmployeeFilter] = useState("all")

  const { data: records, error, isLoading } = useSWR<AttendanceRecord[]>(
    "/api/attendance",
    fetcher
  )
  const { data: employees } = useSWR<Employee[]>("/api/employees", fetcher)

  const employeeMap = new Map(
    employees?.map((e) => [e.employeeId, e.fullName]) ?? []
  )

  const filteredRecords = records?.filter((record) => {
    const matchesDate = dateFilter ? record.date === dateFilter : true
    const matchesEmployee =
      employeeFilter === "all" ? true : record.employeeId === employeeFilter
    return matchesDate && matchesEmployee
  })

  // Compute present days per employee
  const presentDaysMap = new Map<string, number>()
  if (records) {
    for (const r of records) {
      if (r.status === "Present") {
        presentDaysMap.set(r.employeeId, (presentDaysMap.get(r.employeeId) ?? 0) + 1)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="rounded-lg border bg-card">
        <div className="p-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 py-3">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-6 w-16" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center">
        <p className="text-sm text-destructive">
          Failed to load attendance records. Please refresh the page.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="filter-date" className="text-xs text-muted-foreground">
            Filter by Date
          </Label>
          <div className="relative">
            <Input
              id="filter-date"
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full sm:w-44"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="filter-employee" className="text-xs text-muted-foreground">
            Filter by Employee
          </Label>
          <Select value={employeeFilter} onValueChange={setEmployeeFilter}>
            <SelectTrigger id="filter-employee" className="w-full sm:w-56">
              <SelectValue placeholder="All employees" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Employees</SelectItem>
              {employees?.map((emp) => (
                <SelectItem key={emp.id} value={emp.employeeId}>
                  {emp.fullName} ({emp.employeeId})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {(dateFilter || employeeFilter !== "all") && (
          <button
            onClick={() => {
              setDateFilter("")
              setEmployeeFilter("all")
            }}
            className="text-xs text-primary hover:underline self-end pb-2.5"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Present days summary when filtering by employee */}
      {employeeFilter !== "all" && (
        <div className="rounded-lg border bg-muted/50 px-4 py-3">
          <p className="text-sm text-foreground">
            <strong>{employeeMap.get(employeeFilter) || employeeFilter}</strong>
            {" has been present for "}
            <strong>{presentDaysMap.get(employeeFilter) ?? 0}</strong>
            {" day(s) total."}
          </p>
        </div>
      )}

      {/* Table */}
      {(!filteredRecords || filteredRecords.length === 0) ? (
        <div className="rounded-lg border bg-card p-12 text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
              {dateFilter || employeeFilter !== "all" ? (
                <Search className="h-7 w-7 text-muted-foreground" aria-hidden="true" />
              ) : (
                <CalendarCheck className="h-7 w-7 text-muted-foreground" aria-hidden="true" />
              )}
            </div>
            <div>
              <p className="text-base font-medium text-foreground">
                {dateFilter || employeeFilter !== "all"
                  ? "No matching records"
                  : "No attendance records"}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {dateFilter || employeeFilter !== "all"
                  ? "Try adjusting your filters."
                  : "Mark attendance to see records here."}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee ID</TableHead>
                <TableHead>Employee Name</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-mono text-sm">
                    {record.employeeId}
                  </TableCell>
                  <TableCell className="text-foreground">
                    {employeeMap.get(record.employeeId) || "Unknown"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(record.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={record.status === "Present" ? "default" : "destructive"}
                      className={
                        record.status === "Present"
                          ? "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]"
                          : ""
                      }
                    >
                      {record.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
