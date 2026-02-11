"use client"

import { useState } from "react"
import useSWR from "swr"
import { toast } from "sonner"
import { Users, Trash2, Loader2 } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { fetcher } from "@/lib/fetcher"
import type { Employee } from "@/lib/types"

export function EmployeeTable() {
  const { data, error, isLoading, mutate } = useSWR<Employee[]>(
    "/api/employees",
    fetcher
  )
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function handleDelete(employee: Employee) {
    setDeletingId(employee.id)
    try {
      const res = await fetch(`/api/employees/${employee.id}`, {
        method: "DELETE",
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to delete employee")
      }
      toast.success(`${employee.fullName} has been removed.`)
      mutate()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete employee")
    } finally {
      setDeletingId(null)
    }
  }

  if (isLoading) {
    return (
      <div className="rounded-lg border bg-card">
        <div className="p-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 py-3">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-40 flex-1" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-8" />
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
          Failed to load employees. Please refresh the page to try again.
        </p>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-12 text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <Users className="h-7 w-7 text-muted-foreground" aria-hidden="true" />
          </div>
          <div>
            <p className="text-base font-medium text-foreground">No employees found</p>
            <p className="text-sm text-muted-foreground mt-1">
              Get started by adding your first employee.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Employee ID</TableHead>
            <TableHead>Full Name</TableHead>
            <TableHead className="hidden md:table-cell">Email</TableHead>
            <TableHead className="hidden sm:table-cell">Department</TableHead>
            <TableHead className="w-12">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((employee) => (
            <TableRow key={employee.id}>
              <TableCell className="font-mono text-sm">
                {employee.employeeId}
              </TableCell>
              <TableCell>
                <div>
                  <p className="font-medium text-foreground">{employee.fullName}</p>
                  <p className="text-xs text-muted-foreground md:hidden">
                    {employee.email}
                  </p>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell text-muted-foreground">
                {employee.email}
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge variant="secondary">{employee.department}</Badge>
              </TableCell>
              <TableCell>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-destructive"
                      aria-label={`Delete ${employee.fullName}`}
                    >
                      {deletingId === employee.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Employee</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to delete{" "}
                        <strong>{employee.fullName}</strong> ({employee.employeeId})?
                        This will also remove all their attendance records.
                        This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDelete(employee)}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
