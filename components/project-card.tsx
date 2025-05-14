"use client"

import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
  link: string
  image?: string
}

export function ProjectCard({ title, description, tags, link, image }: ProjectCardProps) {
  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
      <Card className="flex h-full flex-col overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <CardContent className="flex-1 p-5">
          <h3 className="mb-2 font-bold">{title}</h3>
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">{description}</p>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="font-normal bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-3">
          <a
            href={link}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Project
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
