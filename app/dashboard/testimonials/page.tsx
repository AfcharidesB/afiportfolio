"use client"
import { DashboardHeader } from "@/components/dashboard-header"
import { TestimonialsForm } from "@/components/testimonials-form"
import { DashboardShell } from "@/components/dashboard-shell"

export default function TestimonialsPage() {
  return (
    <div className="space-y-6">
      <DashboardHeader title="Testimonials" description="Manage testimonials from clients and colleagues" />
      <DashboardShell>
        <TestimonialsForm />
      </DashboardShell>
    </div>
  )
}
