"use client"

import { useState, useEffect } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Trash2 } from "lucide-react"
import { getSkills, createSkill, deleteSkill } from "@/lib/actions"
import { DbStatusChecker } from "@/components/db-status-checker"

interface Skill {
  id: string
  name: string
  category: string
}

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [newSkill, setNewSkill] = useState({ name: "", category: "" })
  const [newCategory, setNewCategory] = useState("")
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadSkills() {
      try {
        const data = await getSkills()
        setSkills(data || [])

        // Extract unique categories
        const uniqueCategories = Array.from(new Set(data.map((skill: Skill) => skill.category)))
        setCategories(uniqueCategories)

        if (uniqueCategories.length > 0) {
          setNewSkill((prev) => ({ ...prev, category: uniqueCategories[0] }))
        }
      } catch (error) {
        console.error("Failed to load skills:", error)
        setError("Failed to load skills. Please check your database connection.")
      } finally {
        setIsLoading(false)
      }
    }

    loadSkills()
  }, [])

  const handleAddSkill = async () => {
    if (!newSkill.name.trim() || !newSkill.category.trim()) {
      setError("Skill name and category are required")
      return
    }

    try {
      const skill = await createSkill(newSkill)
      setSkills([...skills, skill])
      setNewSkill({ name: "", category: newSkill.category })
      setError(null)

      // Add new category to list if it doesn't exist
      if (!categories.includes(skill.category)) {
        setCategories([...categories, skill.category])
      }
    } catch (error) {
      console.error("Failed to add skill:", error)
      setError("Failed to add skill")
    }
  }

  const handleDeleteSkill = async (id: string) => {
    try {
      await deleteSkill(id)
      setSkills(skills.filter((skill) => skill.id !== id))

      // Update categories if needed
      const remainingSkills = skills.filter((skill) => skill.id !== id)
      const remainingCategories = Array.from(new Set(remainingSkills.map((skill) => skill.category)))
      setCategories(remainingCategories)
    } catch (error) {
      console.error("Failed to delete skill:", error)
      setError("Failed to delete skill")
    }
  }

  const handleAddCategory = () => {
    if (!newCategory.trim()) {
      return
    }

    if (categories.includes(newCategory)) {
      setError("Category already exists")
      return
    }

    setCategories([...categories, newCategory])
    setNewSkill({ ...newSkill, category: newCategory })
    setNewCategory("")
    setShowNewCategoryInput(false)
    setError(null)
  }

  const getSkillsByCategory = (category: string) => {
    return skills.filter((skill) => skill.category === category)
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <DashboardHeader title="Skills" description="Manage your technical skills and expertise." />
        <div className="flex items-center justify-center h-64">
          <p>Loading skills...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <DashboardHeader title="Skills" description="Manage your technical skills and expertise." />

      <DbStatusChecker />

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 p-4 rounded-md">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Add New Skill</CardTitle>
          <CardDescription>Add a new skill to your portfolio</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="skill-name">Skill Name</Label>
                <Input
                  id="skill-name"
                  placeholder="e.g. React, TypeScript, AWS"
                  value={newSkill.name}
                  onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="skill-category">Category</Label>
                {showNewCategoryInput ? (
                  <div className="flex gap-2">
                    <Input
                      id="new-category"
                      placeholder="New category name"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                    />
                    <Button onClick={handleAddCategory}>Add</Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowNewCategoryInput(false)
                        setNewCategory("")
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <select
                      id="skill-category"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={newSkill.category}
                      onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    <Button variant="outline" onClick={() => setShowNewCategoryInput(true)}>
                      New Category
                    </Button>
                  </div>
                )}
              </div>
            </div>

            <Button onClick={handleAddSkill} className="w-full md:w-auto">
              <Plus className="mr-2 h-4 w-4" /> Add Skill
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {categories.map((category) => {
          const categorySkills = getSkillsByCategory(category)

          if (categorySkills.length === 0) return null

          return (
            <Card key={category}>
              <CardHeader>
                <CardTitle>{category}</CardTitle>
                <CardDescription>
                  {categorySkills.length} skill{categorySkills.length !== 1 ? "s" : ""}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center gap-2 rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 text-sm"
                    >
                      {skill.name}
                      <button
                        onClick={() => handleDeleteSkill(skill.id)}
                        className="ml-1 rounded-full p-0.5 hover:bg-gray-200 dark:hover:bg-gray-700"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span className="sr-only">Remove skill</span>
                      </button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}

        {skills.length === 0 && (
          <div className="text-center p-8 border border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400 mb-4">No skills added yet</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Add your first skill using the form above</p>
          </div>
        )}
      </div>
    </div>
  )
}
