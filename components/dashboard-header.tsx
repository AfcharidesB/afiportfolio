import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

interface DashboardHeaderProps {
  title: string
  description?: string
}

export function DashboardHeader({ title, description }: DashboardHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400 mb-2">
        <Link href="/dashboard" className="hover:text-zinc-900 dark:hover:text-zinc-100 flex items-center gap-1">
          <Home className="h-3 w-3" />
          <span>Dashboard</span>
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-zinc-900 dark:text-zinc-100">{title}</span>
      </div>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      {description && <p className="text-zinc-600 dark:text-zinc-400">{description}</p>}
    </div>
  )
}
