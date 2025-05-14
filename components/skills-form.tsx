"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface SkillCategory {
  id: string
  name: string
  skills: string[]
}

const defaultCategories: SkillCategory[] = [
  {
    id: "1",
    name: "Core Technologies",
    skills: ["React", "Next.js", "TypeScript", "Redux", "React Native", "Tailwind CSS"],
  },
  {
    id: "2",
    name: "Backend & Database",
    skills: ["Node.js", "Express", "GraphQL", "REST API", "MongoDB", "PostgreSQL", "Firebase"],
  },
  {
    id: "3",
    name: "DevOps & Tools",
    skills: ["AWS", "Docker", "CI/CD", "Git", "GitHub Actions", "Jest", "Cypress"],
  },
  {
    id: "4",
    name: "Methodologies",
    skills: ["Agile/Scrum", "TDD", "Microservices", "Responsive Design", "Performance Optimization"],
  },
]

export function SkillsForm() {
  const [categories, setCategories] = useState<SkillCategory[]>(defaultCategories)
  const [newSkill, setNewSkill] = useState<{ [key: string]: string }>({})

  const addCategory = () => {
    const newCategory: SkillCategory = {
      id: Date.now().toString(),
      name: "",
      skills: [],
    }
    setCategories([...categories, newCategory])
  }

  const updateCategoryName = (id: string, name: string) => {
    setCategories(categories.map((category) => (category.id === id ? { ...category, name } : category)))
  }

  const addSkill = (categoryId: string) => {
    if (!newSkill[categoryId]?.trim()) return

    setCategories(
      categories.map((category) =>
        category.id === categoryId ? { ...category, skills: [...category.skills, newSkill[categoryId]] } : category,
      ),
    )
    setNewSkill({ ...newSkill, [categoryId]: "" })
  }

  const removeSkill = (categoryId: string, skillIndex: number) => {
    setCategories(
      categories.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              skills: category.skills.filter((_, index) => index !== skillIndex),
            }
          : category,
      ),
    )
  }

  const removeCategory = (id: string) => {
    setCategories(categories.filter((category) => category.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Skills</h2>
        <Button onClick={addCategory}>
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>
      <div className="grid gap-6">
        {categories.map((category) => (
          <Card key={category.id} className="border border-gray-200 dark:border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <Input
                  value={category.name}
                  onChange={(e) => updateCategoryName(category.id, e.target.value)}
                  placeholder="Category Name"
                  className="h-7 px-2 py-1 text-lg font-bold"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeCategory(category.id)}
                  className="h-8 w-8 text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Remove category</span>
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 text-sm font-medium"
                  >
                    {skill}
                    <button
                      onClick={() => removeSkill(category.id, index)}
                      className="ml-1 rounded-full p-0.5 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span className="sr-only">Remove skill</span>
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <div className="grid flex-1 gap-2">
                  <Label htmlFor={`new-skill-${category.id}`}>Add Skill</Label>
                  <Input
                    id={`new-skill-${category.id}`}
                    value={newSkill[category.id] || ""}
                    onChange={(e) => setNewSkill({ ...newSkill, [category.id]: e.target.value })}
                    placeholder="Enter skill name"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        addSkill(category.id)
                      }
                    }}
                  />
                </div>
                <Button
                  className="mt-8"
                  onClick={() => addSkill(category.id)}
                  disabled={!newSkill[category.id]?.trim()}
                >
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
