import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    // Try a simple query to check connection
    await prisma.$queryRaw`SELECT 1`

    // Check if there are any projects
    const projects = await prisma.project.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json({
      connected: true,
      error: null,
      queryResult: projects,
    })
  } catch (error) {
    console.error("Database connection error:", error)
    return NextResponse.json({
      connected: false,
      error: error instanceof Error ? error.message : "Unknown database error",
    })
  }
}

export async function POST() {
  try {
    // Check if there are any projects
    const projectCount = await prisma.project.count()

    if (projectCount === 0) {
      // Create sample project
      await prisma.project.create({
        data: {
          title: "Sample Project",
          description: "This is a sample project to get you started with your portfolio.",
          fullDescription:
            "## Overview\n\nThis is a sample project created automatically to help you get started with your portfolio.\n\n## Features\n\n- Feature 1: Implemented responsive design that improved mobile conversion rates by 25%\n- Feature 2: Integrated payment processing system that handles 10,000+ transactions monthly\n- Feature 3: Built custom analytics dashboard that reduced decision-making time by 40%",
          technologies: "Next.js, React, Tailwind CSS, PostgreSQL",
          link: "https://example.com",
          githubLink: "https://github.com/example/sample-project",
          image: "/placeholder.svg?height=300&width=400",
          screenshots: ["/placeholder.svg?height=600&width=800", "/placeholder.svg?height=600&width=800"],
        },
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error initializing database:", error)
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    })
  }
}
