import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  BarChart3,
  FileText,
  FolderKanban,
  MessageSquareQuote,
  Settings,
  User,
} from "lucide-react";
import { DbStatusChecker } from "@/components/db-status-checker";
import { SeedDatabaseButton } from "@/components/seed-database-button";

export default function DashboardPage() {
  return (
    <div className="space-y-6 ">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Manage your portfolio content and settings.
        </p>
      </div>

      <div className="space-y-6">
        <DbStatusChecker />

        <div className="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-2">Populate Your Dashboard</h2>
          <p className="mb-4">
            Add all your portfolio content to the database so you can manage it
            through the dashboard.
          </p>
          <SeedDatabaseButton />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <FolderKanban className="h-5 w-5 text-blue-500" />
              Projects
            </CardTitle>
            <CardDescription>Manage your portfolio projects</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              Add, edit or remove your projects with measurable outcomes.
            </p>
            <Button asChild>
              <Link href="/dashboard/projects">Manage Projects</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-blue-500" />
              Profile
            </CardTitle>
            <CardDescription>Update your personal information</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              Edit your name, title, contact information and bio.
            </p>
            <Button asChild>
              <Link href="/dashboard/profile">Edit Profile</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-500" />
              Skills
            </CardTitle>
            <CardDescription>Update your technical skills</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              Add or remove skills and competencies to showcase.
            </p>
            <Button asChild>
              <Link href="/dashboard/skills">Manage Skills</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-500" />
              Experience
            </CardTitle>
            <CardDescription>Update your work experience</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              Add, edit or remove your professional experience.
            </p>
            <Button asChild>
              <Link href="/dashboard/experience">Manage Experience</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <MessageSquareQuote className="h-5 w-5 text-blue-500" />
              Testimonials
            </CardTitle>
            <CardDescription>Manage client testimonials</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              Add or edit testimonials from clients and colleagues.
            </p>
            <Button asChild>
              <Link href="/dashboard/testimonials">Manage Testimonials</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-blue-500" />
              Settings
            </CardTitle>
            <CardDescription>Configure portfolio settings</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              Update SEO, theme preferences and site configuration.
            </p>
            <Button asChild>
              <Link href="/dashboard/settings">Edit Settings</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
