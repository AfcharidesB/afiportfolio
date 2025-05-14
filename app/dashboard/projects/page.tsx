"use client";

import { useEffect, useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Plus,
  Trash2,
  ExternalLink,
  ImagePlus,
  Github,
  XIcon,
} from "lucide-react";
import { DashboardHeader } from "@/components/dashboard-header";
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject,
} from "@/lib/actions";
import { DbStatusChecker } from "@/components/db-status-checker";
import Image from "next/image";
import { UploadDropzone } from "@/lib/uploadthing";

interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  technologies: string;
  link: string;
  githubLink?: string;
  image: string;
  screenshots: string[];
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getProjects();
        console.log("Projects loaded:", data);
        setProjects(data || []);
      } catch (error) {
        console.error("Failed to load projects:", error);
        setError(
          "Failed to load projects. Please check your database connection."
        );
        setProjects([]);
      } finally {
        setIsLoading(false);
      }
    }

    loadProjects();
  }, []);

  const addNewProject = () => {
    const newProject: Project = {
      id: `new-${Date.now()}`,
      title: "New Project",
      description: "Brief description of your project and its impact.",
      fullDescription: "Detailed description of your project.",
      technologies: "Technology 1, Technology 2",
      link: "https://example.com",
      githubLink: "https://github.com/username/project",
      image: "/placeholder.svg?height=300&width=400",
      screenshots: ["/placeholder.svg?height=600&width=800"],
    };

    setActiveProject(newProject);
    setIsEditing(true);
  };

  const updateProjectField = (
    field: keyof Project,
    value: string | string[]
  ) => {
    if (!activeProject) return;

    setActiveProject({
      ...activeProject,
      [field]: value,
    });
  };

  const saveProject = async () => {
    if (!activeProject) return;

    // Validation
    if (
      !activeProject.title ||
      !activeProject.description ||
      !activeProject.image
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      if (activeProject.id.startsWith("new-")) {
        // Nouveau projet
        const savedProject = await createProject({
          title: activeProject.title,
          description: activeProject.description,
          fullDescription: activeProject.fullDescription,
          technologies: activeProject.technologies,
          link: activeProject.link,
          githubLink: activeProject.githubLink,
          image: activeProject.image, // Inclure l'image principale
          screenshots: activeProject.screenshots, // Inclure les captures d'écran
        });
        setProjects([savedProject, ...projects]);
        setActiveProject(savedProject);
      } else {
        // Projet existant
        const updatedProject = await updateProject(activeProject.id, {
          title: activeProject.title,
          description: activeProject.description,
          fullDescription: activeProject.fullDescription,
          technologies: activeProject.technologies,
          link: activeProject.link,
          githubLink: activeProject.githubLink,
          image: activeProject.image, // Inclure l'image principale
          screenshots: activeProject.screenshots, // Inclure les captures d'écran
        });
        setProjects(
          projects.map((p) => (p.id === updatedProject.id ? updatedProject : p))
        );
        setActiveProject(updatedProject);
      }
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to save project:", error);
      setError("Failed to save project. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (
      confirm(
        "Are you sure you want to delete this project? This action cannot be undone."
      )
    ) {
      try {
        await deleteProject(id);
        setProjects(projects.filter((p) => p.id !== id));
        if (activeProject?.id === id) {
          setActiveProject(null);
          setIsEditing(false);
        }
      } catch (error) {
        console.error("Failed to delete project:", error);
        setError("Failed to delete project. Please try again.");
      }
    }
  };

  const addScreenshot = () => {
    if (!activeProject) return;

    updateProjectField("screenshots", [
      ...activeProject.screenshots,
      "/placeholder.svg?height=600&width=800",
    ]);
  };

  const [image, setImages] = useState<string | undefined>(undefined);
  const [screenShot, setScreenShoot] = useState<string[]>([]);
  const handleDelete = (index: number) => {
    setScreenShoot(screenShot.filter((_, i) => i !== index));
  };

  const projectList = useMemo(() => {
    return projects.map((project) => (
      <div
        key={project.id}
        className={`p-3 border rounded-md cursor-pointer ${
          activeProject?.id === project.id
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
            : "border-zinc-200 dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-700"
        }`}
        onClick={() => {
          setActiveProject(project);
          setIsEditing(false);
        }}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-medium">{project.title}</h3>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteProject(project.id);
            }}
            aria-label="Delete project"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
          {project.description}
        </p>
      </div>
    ));
  }, [projects, activeProject]);

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Projects"
        description="Manage your portfolio projects"
      />

      <DbStatusChecker />

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 p-4 rounded-md mb-4">
          <p>{error}</p>
          <Button onClick={() => window.location.reload()} className="mt-2">
            Retry
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <Button
            onClick={addNewProject}
            className="w-full flex items-center gap-2"
          >
            <Plus className="h-4 w-4" /> Add New Project
          </Button>

          <div className="space-y-2 border border-zinc-200 dark:border-zinc-800 rounded-md p-4">
            <h3 className="font-medium mb-2">Your Projects</h3>
            {isLoading ? (
              <p className="text-center py-4 text-sm text-zinc-500">
                Loading projects...
              </p>
            ) : projects.length > 0 ? (
              projectList
            ) : (
              <div className="p-6 text-center border border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg">
                <p className="text-zinc-500 dark:text-zinc-400 mb-4">
                  No projects yet
                </p>
                <Button
                  onClick={addNewProject}
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Plus className="h-4 w-4" /> Add Your First Project
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          {activeProject ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {isEditing ? (
                    <Input
                      value={activeProject.title}
                      onChange={(e) =>
                        updateProjectField("title", e.target.value)
                      }
                      className="font-bold"
                    />
                  ) : (
                    activeProject.title
                  )}

                  {!isEditing ? (
                    <Button onClick={() => setIsEditing(true)}>
                      Edit Project
                    </Button>
                  ) : (
                    <Button onClick={saveProject} disabled={isSaving}>
                      {isSaving ? "Saving..." : "Save Changes"}
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-6">
                {isEditing ? (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="description">Brief Description</Label>
                      <Textarea
                        id="description"
                        value={activeProject.description}
                        onChange={(e) =>
                          updateProjectField("description", e.target.value)
                        }
                        rows={3}
                      />
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        A concise description with measurable outcomes (150-200
                        characters)
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fullDescription">Full Description</Label>
                      <Textarea
                        id="fullDescription"
                        value={activeProject.fullDescription}
                        onChange={(e) =>
                          updateProjectField("fullDescription", e.target.value)
                        }
                        rows={10}
                      />
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        Supports markdown formatting. Use ## for section
                        headers.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="technologies">Technologies</Label>
                        <Input
                          id="technologies"
                          value={activeProject.technologies}
                          onChange={(e) =>
                            updateProjectField("technologies", e.target.value)
                          }
                        />
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          Comma separated list of technologies
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="link">Project URL</Label>
                        <Input
                          id="link"
                          value={activeProject.link}
                          onChange={(e) =>
                            updateProjectField("link", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="githubLink">GitHub URL (Optional)</Label>
                      <Input
                        id="githubLink"
                        value={activeProject.githubLink || ""}
                        onChange={(e) =>
                          updateProjectField("githubLink", e.target.value)
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="image">Main Image</Label>
                      {activeProject.image ? (
                        <div className="relative w-[200px] h-[200px]">
                          <Image
                            src={activeProject.image}
                            alt="Main Image"
                            layout="fill"
                            objectFit="cover"
                            className="rounded-md border"
                          />
                          <Button
                            variant="destructive"
                            size="icon"
                            className="absolute top-2 right-2"
                            onClick={() => updateProjectField("image", "")} // Supprime l'image
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <UploadDropzone
                          endpoint="imageUploader"
                          onClientUploadComplete={(res) => {
                            const uploadedImage = res[0].ufsUrl; // URL de l'image uploadée
                            updateProjectField("image", uploadedImage); // Met à jour activeProject.image
                            console.log("Image uploaded:", uploadedImage);
                            alert("Image upload completed!");
                          }}
                          onUploadError={(error: Error) => {
                            alert(`ERROR! ${error.message}`);
                          }}
                        />
                      )}
                      {isUploading && <p>Uploading image...</p>}
                    </div>

                    <div className="space-y-4">
                      <Label>Screenshots</Label>
                      <div className="">
                        {activeProject.screenshots.length > 0 ? (
                          <div className="flex gap-5">
                            {activeProject.screenshots.map(
                              (screenshot, index) => (
                                <div
                                  key={index}
                                  className="relative w-[100px] h-[100px]"
                                >
                                  <Image
                                    height={100}
                                    width={100}
                                    src={screenshot}
                                    alt={`Screenshot ${index + 1}`}
                                    className="w-full h-full object-cover rounded-lg border"
                                  />
                                  <button
                                    onClick={() => {
                                      const updatedScreenshots =
                                        activeProject.screenshots.filter(
                                          (_, i) => i !== index
                                        );
                                      updateProjectField(
                                        "screenshots",
                                        updatedScreenshots
                                      ); // Supprime la capture d'écran
                                    }}
                                    type="button"
                                    className="absolute -top-3 -right-3 bg-red-500 p-2 rounded-lg text-white"
                                  >
                                    <XIcon className="w-3 h-3" />
                                  </button>
                                </div>
                              )
                            )}
                          </div>
                        ) : (
                          <p>No screenshots uploaded yet.</p>
                        )}
                        <UploadDropzone
                          endpoint="screenShotUploader"
                          onClientUploadComplete={(res) => {
                            const uploadedScreenshots = res.map(
                              (r) => r.ufsUrl
                            ); // URLs des captures d'écran uploadées
                            updateProjectField("screenshots", [
                              ...activeProject.screenshots,
                              ...uploadedScreenshots,
                            ]); // Ajoute les nouvelles captures d'écran
                            console.log(
                              "Screenshots uploaded:",
                              uploadedScreenshots
                            );
                            alert("Screenshots upload completed!");
                          }}
                          onUploadError={(error: Error) => {
                            alert(`ERROR! ${error.message}`);
                          }}
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                        Description
                      </h3>
                      <p>{activeProject.description}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                        Technologies
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.technologies.split(", ").map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-md text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <ExternalLink className="h-4 w-4 text-zinc-500" />
                        <a
                          href={activeProject.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500 hover:underline"
                        >
                          {activeProject.link}
                        </a>
                      </div>

                      {activeProject.githubLink && (
                        <div className="flex items-center gap-2">
                          <Github className="h-4 w-4 text-zinc-500" />
                          <a
                            href={activeProject.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:underline"
                          >
                            {activeProject.githubLink}
                          </a>
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                        Main Image
                      </h3>
                      <img
                        src={activeProject.image || "/placeholder.svg"}
                        alt={activeProject.title}
                        className="w-full h-48 object-cover rounded-md border border-zinc-200 dark:border-zinc-800"
                      />
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                        Screenshots ({activeProject.screenshots.length})
                      </h3>
                      <div className="grid grid-cols-3 gap-2">
                        {activeProject.screenshots.map((screenshot, index) => (
                          <img
                            key={index}
                            src={screenshot || "/placeholder.svg"}
                            alt={`Screenshot ${index + 1}`}
                            className="w-full h-20 object-cover rounded-md border border-zinc-200 dark:border-zinc-800"
                          />
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </CardContent>

              <CardFooter className="flex justify-between">
                {isEditing ? (
                  <Button
                    variant="outline"
                    onClick={() => {
                      if (
                        confirm(
                          "Are you sure you want to discard your changes?"
                        )
                      ) {
                        setIsEditing(false);
                      }
                    }}
                  >
                    Cancel
                  </Button>
                ) : (
                  <Button variant="outline" asChild>
                    <a
                      href={`/projects/${activeProject.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Preview Project Page
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ) : (
            <div className="flex flex-col items-center justify-center h-[400px] border border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg p-6 text-center">
              <h3 className="text-xl font-medium mb-2">No Project Selected</h3>
              <p className="text-zinc-500 dark:text-zinc-400 mb-6">
                Select a project from the list or create a new one to get
                started.
              </p>
              <Button
                onClick={addNewProject}
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" /> Add New Project
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
