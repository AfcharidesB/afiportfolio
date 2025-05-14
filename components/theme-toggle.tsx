"use client"

import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
      className="relative"
    >
      <Sun className="h-5 w-5 transition-all dark:absolute dark:opacity-0" />
      <Moon className="absolute h-5 w-5 transition-all opacity-0 dark:opacity-100 dark:relative" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
