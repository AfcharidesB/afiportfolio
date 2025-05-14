"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ChevronRight,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Moon,
  Plus,
  Sun,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";

export default function Home({ profile, projects, skills, experiences }: any) {
  const { theme, setTheme } = useTheme();
  const [showAllProjects, setShowAllProjects] = useState(false);

  // Afficher uniquement les 3 premiers projets par défaut
  const visibleProjects = showAllProjects ? projects : projects.slice(0, 3);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="rounded-full p-2 bg-white dark:bg-zinc-800 shadow-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700 relative"
          aria-label="Toggle theme"
        >
          <Sun className="h-5 w-5 transition-all dark:absolute dark:opacity-0" />
          <Moon className="absolute h-5 w-5 transition-all opacity-0 dark:opacity-100 dark:relative" />
          <span className="sr-only">Toggle theme</span>
        </button>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-16 md:py-24">
        {/* Profil */}
        <section className="mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <h1 className="text-2xl font-bold">
              {profile?.name || "John Doe"}
            </h1>
            <div className="flex gap-2">
              <a
                href={profile?.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              ></a>
              <a
                href={profile?.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              ></a>
              <a
                href={`mailto:${profile?.email}`}
                className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {profile?.title || ""}
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">
              {profile?.bio || ""}
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <Button asChild>
                <a
                  href={profile?.resumeUrl || "/resume.pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" /> Curriculum Vitae
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a
                  className="dark:text-black"
                  href={`mailto:${profile?.email}`}
                >
                  Me contacter
                </a>
              </Button>
            </div>
          </motion.div>
        </section>

        {/* Projects */}
        <section className="mb-16 md:mb-24">
          <h2 className="text-2xl font-bold mb-6">
            Projets à impact mesurable
          </h2>

          <div className="space-y-8">
            {visibleProjects.map((project: any) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3 h-[200px] overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:w-2/3">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-3">
                      {project.description}
                    </p>
                    <p className="text-sm font-medium mb-4">
                      <span className="text-zinc-500 dark:text-zinc-500">
                        Technologies:
                      </span>{" "}
                      {project.technologies}
                    </p>
                    <div className="flex gap-3">
                      <Button size="sm" asChild>
                        <Link href={`/projects/${project.id}`}>
                          View Details <ChevronRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center dark:text-black"
                        >
                          Live Demo <ExternalLink className="ml-1 h-3 w-3" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {projects.length > 3 && (
            <div className="mt-8 text-center">
              <Button
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="flex items-center gap-2"
              >
                {showAllProjects ? "Show Less" : "Show More Projects"}
                {!showAllProjects && <Plus className="h-4 w-4" />}
              </Button>
            </div>
          )}
        </section>

        {/* Skills */}
        <section className="mb-16 md:mb-24">
          <h2 className="text-2xl font-bold mb-6">Compétences et pratiques</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {skills.map((skill: any) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className="flex items-center p-3 border border-zinc-200 dark:border-zinc-800 rounded-md"
              >
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                <span>{skill.category}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experiences */}
        <section className="mb-16 md:mb-24">
          <h2 className="text-2xl font-bold mb-6">
            Expérience Professionnelle
          </h2>

          <div className="space-y-12">
            {experiences.map((experience: any) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">
                    {experience.role} | {experience.company}
                  </h3>
                </div>
                <ul className="space-y-2 mb-6">
                  {experience.achievements.map((achievement: any) => (
                    <li key={achievement.id} className="flex items-start">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 mr-2" />
                      <span className="text-zinc-600 dark:text-zinc-400">
                        {achievement.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8">
        <div className="max-w-5xl mx-auto px-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
          <p>
            © {new Date().getFullYear()} Afcharides Botsy. Tout droit réservé.
          </p>
        </div>
      </footer>
    </div>
  );
}
