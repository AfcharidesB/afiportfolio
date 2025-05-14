import Link from "next/link"
import { ArrowLeft, ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { notFound } from "next/navigation"
import { getProject } from "@/lib/actions"

export async function generateMetadata({ params }: { params: { id: string } }) {
  const project = await getProject(params.id)

  if (!project) {
    return {
      title: "Project Not Found",
    }
  }

  return {
    title: `${project.title} | John Doe Portfolio`,
    description: project.description,
  }
}

export default async function ProjectPage({ params }: { params: { id: string } }) {
  const project = await getProject(params.id)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
      <main className="max-w-5xl mx-auto px-4 py-16">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-blue-500 hover:text-blue-600 mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Portfolio
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">{project.title}</h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">{project.description}</p>

          <div className="flex flex-wrap gap-3 mb-8">
            <Button asChild>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <ExternalLink className="h-4 w-4" /> Visit Live Site
              </a>
            </Button>
            {project.githubLink && (
              <Button variant="outline" asChild>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github className="h-4 w-4" /> View Code
                </a>
              </Button>
            )}
          </div>
        </div>

        <div className="mb-12">
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-[400px] object-cover rounded-lg mb-4"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
            <div className="prose prose-zinc dark:prose-invert max-w-none">
              {project.fullDescription.split("\n\n").map((paragraph, i) => {
                if (paragraph.startsWith("## ")) {
                  return (
                    <h3 key={i} className="text-xl font-bold mt-6 mb-3">
                      {paragraph.replace("## ", "")}
                    </h3>
                  )
                }
                return (
                  <p key={i} className="mb-4">
                    {paragraph}
                  </p>
                )
              })}
            </div>
          </div>

          <div>
            <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.split(", ").map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Project Screenshots</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.screenshots.map((screenshot, index) => (
              <div key={index} className="border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                <img
                  src={screenshot || "/placeholder.svg"}
                  alt={`${project.title} screenshot ${index + 1}`}
                  className="w-full h-[200px] object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8">
        <div className="max-w-5xl mx-auto px-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
          <p>© {new Date().getFullYear()} John Doe. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
