"use client"

import useSWR from "swr"
import { Users, Building2, UserCheck, UserX } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { fetcher } from "@/lib/fetcher"
import type { DashboardSummary } from "@/lib/types"

const summaryConfig = [
  {
    key: "totalEmployees" as const,
    label: "Total Employees",
    icon: Users,
    color: "bg-primary/10 text-primary",
  },
  {
    key: "departments" as const,
    label: "Departments",
    icon: Building2,
    color: "bg-[hsl(var(--accent))]/10 text-[hsl(var(--accent))]",
  },
  {
    key: "presentToday" as const,
    label: "Present Today",
    icon: UserCheck,
    color: "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]",
  },
  {
    key: "absentToday" as const,
    label: "Absent Today",
    icon: UserX,
    color: "bg-destructive/10 text-destructive",
  },
]

export function SummaryCards() {
  const { data, error, isLoading } = useSWR<DashboardSummary>(
    "/api/dashboard",
    fetcher,
    { refreshInterval: 10000 }
  )

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <Skeleton className="h-12 w-12 rounded-lg" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-20 mb-2" />
                  <Skeleton className="h-7 w-10" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Card className="border-destructive/30 bg-destructive/5">
        <CardContent className="p-6">
          <p className="text-sm text-destructive">
            Failed to load dashboard summary. Please try again later.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {summaryConfig.map((item) => (
        <Card key={item.key} className="transition-shadow hover:shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-lg ${item.color}`}
              >
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="text-2xl font-semibold text-foreground">
                  {data?.[item.key] ?? 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
