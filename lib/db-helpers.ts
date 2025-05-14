import { prisma } from "@/lib/prisma"

// Function to check if the database is connected
export async function checkDatabaseConnection() {
  try {
    // Try a simple query to check connection
    await prisma.$queryRaw`SELECT 1`
    return { connected: true, error: null }
  } catch (error) {
    console.error("Database connection error:", error)
    return {
      connected: false,
      error: error instanceof Error ? error.message : "Unknown database error",
    }
  }
}

// Function to initialize the database with sample data if it's empty
export async function initializeDatabaseIfEmpty() {
  try {
    // Check if there are any projects
    const projectCount = await prisma.project.count()

    if (projectCount === 0) {
      // Create sample project
      await prisma.project.create({
        data: {
          title: "Sample Project",
          description: "This is a sample project to get you started.",
          fullDescription:
            "## Overview\n\nThis is a sample project created automatically to help you get started with your portfolio.\n\n## Features\n\n- Feature 1\n- Feature 2\n- Feature 3",
          technologies: "Next.js, React, Tailwind CSS",
          link: "https://example.com",
          githubLink: "https://github.com/example/sample-project",
          image: "/placeholder.svg?height=300&width=400",
          screenshots: ["/placeholder.svg?height=600&width=800"],
        },
      })
    }

    // Check if there are any skills
    const skillCount = await prisma.skill.count()

    if (skillCount === 0) {
      // Create sample skills
      await prisma.skill.createMany({
        data: [
          { name: "React", category: "Frontend" },
          { name: "Next.js", category: "Frontend" },
          { name: "TypeScript", category: "Languages" },
          { name: "Node.js", category: "Backend" },
          { name: "PostgreSQL", category: "Database" },
        ],
      })
    }

    return { success: true }
  } catch (error) {
    console.error("Error initializing database:", error)
    return { success: false, error }
  }
}
