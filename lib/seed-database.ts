"use server"

import { prisma } from "@/lib/prisma"

export async function seedDatabase() {
  console.log("Starting database seeding...")

  try {
    // Check if we already have data
    const projectCount = await prisma.project.count()
    const skillCount = await prisma.skill.count()
    const experienceCount = await prisma.experience.count()

    console.log(`Current data: ${projectCount} projects, ${skillCount} skills, ${experienceCount} experiences`)

    // Only seed if the database is empty
    if (projectCount === 0) {
      console.log("Seeding projects...")
      await seedProjects()
    }

    if (skillCount === 0) {
      console.log("Seeding skills...")
      await seedSkills()
    }

    if (experienceCount === 0) {
      console.log("Seeding experiences...")
      await seedExperiences()
    }

    return { success: true, message: "Database seeded successfully" }
  } catch (error) {
    console.error("Error seeding database:", error)
    return {
      success: false,
      message: "Failed to seed database",
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

async function seedProjects() {
  const projects = [
    {
      title: "E-commerce Platform",
      description:
        "Increased conversion rates by 20% and reduced cart abandonment by 15% through optimized checkout flow and performance improvements.",
      fullDescription: `## Overview

This e-commerce platform was built to provide a seamless shopping experience with optimized performance and conversion rates.

## Challenges

- High cart abandonment rate (35%)
- Slow page load times (5+ seconds)
- Poor mobile experience
- Complex checkout process

## Solutions

### Performance Optimization
- Implemented code splitting and lazy loading
- Optimized images and assets
- Added server-side rendering for critical pages

### UX Improvements
- Redesigned checkout flow reducing steps from 5 to 3
- Added persistent shopping cart
- Implemented one-click purchasing for returning customers

### Mobile Experience
- Created responsive design with mobile-first approach
- Added touch-friendly navigation
- Optimized for various screen sizes

## Results

- **20% increase** in conversion rates
- **15% reduction** in cart abandonment
- **70% faster** page load times
- **35% increase** in mobile purchases`,
      technologies: "Next.js, PostgreSQL, Stripe, Tailwind CSS",
      link: "https://example.com/ecommerce",
      githubLink: "https://github.com/johndoe/ecommerce-platform",
      image: "/placeholder.svg?height=300&width=400",
      screenshots: [
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
      ],
    },
    {
      title: "Healthcare Portal",
      description:
        "Built HIPAA-compliant patient portal serving 50,000+ monthly users, reducing administrative workload by 35% and improving patient satisfaction scores by 28%.",
      fullDescription: `## Overview

A secure healthcare portal that connects patients with their medical providers while ensuring HIPAA compliance and data security.

## Features

- Secure messaging between patients and providers
- Appointment scheduling and reminders
- Medical records access and management
- Prescription refill requests
- Billing and insurance management

## Technical Implementation

### Security
- End-to-end encryption for all communications
- Role-based access control
- Audit logging for compliance
- Two-factor authentication

### Scalability
- Microservices architecture
- Containerized deployment with Kubernetes
- Automated scaling based on demand

## Impact

- **50,000+ monthly active users**
- **35% reduction** in administrative workload
- **28% improvement** in patient satisfaction scores
- **42% decrease** in phone call volume to medical offices`,
      technologies: "React, Node.js, MongoDB, AWS",
      link: "https://example.com/healthcare",
      githubLink: "https://github.com/johndoe/healthcare-portal",
      image: "/placeholder.svg?height=300&width=400",
      screenshots: ["/placeholder.svg?height=600&width=800", "/placeholder.svg?height=600&width=800"],
    },
    {
      title: "Fintech Mobile App",
      description:
        "Developed cross-platform app with 100,000+ downloads, 4.8/5 rating, and 40% lower development costs compared to native development.",
      fullDescription: `## Overview

A mobile fintech application that allows users to manage investments, track expenses, and make payments securely from their smartphones.

## Key Features

- Real-time investment portfolio tracking
- Expense categorization and budgeting
- Peer-to-peer payments
- Bill payment and scheduling
- Financial insights and recommendations

## Technical Challenges

### Cross-Platform Development
- Used React Native for shared codebase between iOS and Android
- Implemented platform-specific UI components where necessary
- Optimized performance for both platforms

### Security
- Implemented biometric authentication
- Added encryption for sensitive data
- Created secure API communication

## Results

- **100,000+ downloads** across iOS and Android
- **4.8/5 average rating** on app stores
- **40% cost reduction** compared to native development
- **65% user retention** after 3 months`,
      technologies: "React Native, Redux, Firebase",
      link: "https://example.com/fintech",
      githubLink: "https://github.com/johndoe/fintech-app",
      image: "/placeholder.svg?height=300&width=400",
      screenshots: [
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
      ],
    },
    {
      title: "Analytics Dashboard",
      description:
        "Created real-time analytics dashboard that reduced decision-making time by 40% and increased data-driven insights by 65% for enterprise clients.",
      fullDescription: `## Overview

An enterprise analytics dashboard providing real-time insights and visualizations for business intelligence.

## Features

- Real-time data processing and visualization
- Customizable dashboard layouts
- Interactive charts and graphs
- Automated reporting and alerts
- Data export and integration capabilities

## Technical Implementation

### Real-time Processing
- Event-driven architecture with WebSockets
- Stream processing for large datasets
- Caching strategies for performance

### Visualization
- Custom D3.js visualizations
- Interactive filtering and drill-down capabilities
- Responsive design for all device sizes

## Business Impact

- **40% reduction** in decision-making time
- **65% increase** in data-driven insights
- **30% improvement** in operational efficiency
- **25% decrease** in reporting costs`,
      technologies: "React, D3.js, Node.js, WebSockets",
      link: "https://example.com/analytics",
      githubLink: "https://github.com/johndoe/analytics-dashboard",
      image: "/placeholder.svg?height=300&width=400",
      screenshots: ["/placeholder.svg?height=600&width=800", "/placeholder.svg?height=600&width=800"],
    },
    {
      title: "Inventory Management System",
      description:
        "Developed inventory system that reduced stockouts by 75% and improved inventory accuracy from 92% to 99.8% through automated tracking.",
      fullDescription: `## Overview

An inventory management system designed for retail and warehouse operations with real-time tracking and predictive analytics.

## Challenges

- Frequent stockouts leading to lost sales
- Manual inventory counts causing errors
- Inefficient reordering processes
- Limited visibility into inventory movements

## Solutions

### Automated Tracking
- Barcode and RFID integration
- Real-time inventory updates
- Automated alerts for low stock levels

### Predictive Analytics
- Demand forecasting algorithms
- Seasonal trend analysis
- Automatic reorder point calculations

### Process Optimization
- Streamlined receiving and putaway processes
- Optimized picking routes
- Integrated with shipping and logistics systems

## Results

- **75% reduction** in stockouts
- **Improved accuracy** from 92% to 99.8%
- **30% decrease** in carrying costs
- **45% faster** order fulfillment`,
      technologies: "Vue.js, Express, PostgreSQL",
      link: "https://example.com/inventory",
      githubLink: "https://github.com/johndoe/inventory-system",
      image: "/placeholder.svg?height=300&width=400",
      screenshots: ["/placeholder.svg?height=600&width=800", "/placeholder.svg?height=600&width=800"],
    },
    {
      title: "Social Media Platform",
      description:
        "Built scalable social platform handling 500,000+ daily active users with 99.99% uptime and 300ms average response time.",
      fullDescription: `## Overview

A niche social media platform focused on connecting professionals in specific industries with robust features and high performance.

## Technical Challenges

### Scalability
- Microservices architecture for independent scaling
- Distributed database with sharding
- CDN integration for static assets
- Caching strategies at multiple levels

### Performance
- Optimized API endpoints for minimal response times
- Efficient database queries and indexing
- Background processing for intensive operations
- Progressive loading of content

### Features
- Real-time messaging and notifications
- Content discovery algorithms
- Media sharing and processing
- User authentication and privacy controls

## Results

- **500,000+ daily active users**
- **99.99% uptime** over 12 months
- **300ms average response time**
- **2.5 million** daily content interactions`,
      technologies: "React, GraphQL, Node.js, Redis",
      link: "https://example.com/social",
      githubLink: "https://github.com/johndoe/social-platform",
      image: "/placeholder.svg?height=300&width=400",
      screenshots: [
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
        "/placeholder.svg?height=600&width=800",
      ],
    },
  ]

  for (const project of projects) {
    await prisma.project.create({
      data: project,
    })
  }
}

async function seedSkills() {
  const skillCategories = [
    {
      name: "Frontend Development",
      skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Redux"],
    },
    {
      name: "Mobile Development",
      skills: ["React Native", "Expo", "iOS", "Android", "Flutter"],
    },
    {
      name: "Backend Development",
      skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Firebase", "GraphQL", "REST API"],
    },
    {
      name: "DevOps & Tools",
      skills: ["Git", "GitHub", "Docker", "CI/CD", "Jest", "Figma", "Agile"],
    },
  ]

  for (const category of skillCategories) {
    for (const skillName of category.skills) {
      await prisma.skill.create({
        data: {
          name: skillName,
          category: category.name,
        },
      })
    }
  }
}

async function seedExperiences() {
  const experiences = [
    {
      role: "Senior Software Engineer",
      company: "TechCorp",
      startDate: new Date("2020-01-01"),
      endDate: null,
      current: true,
      achievements: [
        "Led development of SaaS platform that increased revenue by 35%",
        "Reduced application load time by 60% through performance optimization",
        "Implemented CI/CD pipeline reducing deployment time from days to hours",
        "Mentored 5 junior developers who were promoted within 18 months",
      ],
    },
    {
      role: "Software Developer",
      company: "InnovateSoft",
      startDate: new Date("2018-03-01"),
      endDate: new Date("2019-12-31"),
      current: false,
      achievements: [
        "Developed mobile applications with 98% crash-free user sessions",
        "Reduced API response times by 40% through query optimization",
        "Built microservices architecture that improved scalability during 300% user growth",
        "Implemented automated testing that caught 95% of bugs before production",
      ],
    },
  ]

  for (const exp of experiences) {
    await prisma.experience.create({
      data: {
        role: exp.role,
        company: exp.company,
        startDate: exp.startDate,
        endDate: exp.endDate,
        current: exp.current,
        achievements: {
          create: exp.achievements.map((text) => ({ text })),
        },
      },
    })
  }
}
