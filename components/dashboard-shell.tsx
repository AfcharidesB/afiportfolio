import type React from "react"
interface DashboardShellProps {
  children: React.ReactNode
}

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="grid gap-8">
      <div className="flex flex-col gap-4 rounded-lg border p-6 shadow-sm">{children}</div>
    </div>
  )
}
