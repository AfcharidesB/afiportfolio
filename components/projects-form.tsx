"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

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

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  screenShot: string[];
  tags: string;
  link: string;
}

const defaultProjects: Project[] = [];

export function ProjectsForm() {
  const [projects, setProjects] = useState<Project[]>(defaultProjects);

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: "",
      description: "",
      image: "",
      screenShot: [],
      tags: "",
      link: "",
    };
    setProjects([...projects, newProject]);
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    setProjects(
      projects.map((project) =>
        project.id === id ? { ...project, [field]: value } : project
      )
    );
  };

  const removeProject = (id: string) => {
    setProjects(projects.filter((project) => project.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Projects</h2>
        <Button onClick={addProject}>
          <Plus className="mr-2 h-4 w-4" />
          Add Project
        </Button>
      </div>
      <div className="grid gap-6">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="border border-gray-200 dark:border-gray-800"
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <Input
                  value={project.title}
                  onChange={(e) =>
                    updateProject(project.id, "title", e.target.value)
                  }
                  placeholder="Project Title"
                  className="h-7 px-2 py-1 text-lg font-bold"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeProject(project.id)}
                  className="h-8 w-8 text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Remove project</span>
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor={`description-${project.id}`}>Description</Label>
                <Textarea
                  id={`description-${project.id}`}
                  value={project.description}
                  onChange={(e) =>
                    updateProject(project.id, "description", e.target.value)
                  }
                  placeholder="Project description with measurable outcomes"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor={`tags-${project.id}`}>
                  Tags (comma separated)
                </Label>
                <Input
                  id={`tags-${project.id}`}
                  value={project.tags}
                  onChange={(e) =>
                    updateProject(project.id, "tags", e.target.value)
                  }
                  placeholder="React, TypeScript, Tailwind CSS"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor={`link-${project.id}`}>Project Link</Label>
                <Input
                  id={`link-${project.id}`}
                  value={project.link}
                  onChange={(e) =>
                    updateProject(project.id, "link", e.target.value)
                  }
                  placeholder="https://example.com"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Save Project
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
