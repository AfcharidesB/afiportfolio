"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProfileForm } from "@/components/profile-form"
import { ProjectsForm } from "@/components/projects-form"
import { SkillsForm } from "@/components/skills-form"
import { SettingsForm } from "@/components/settings-form"

export function DashboardTabs() {
  const [activeTab, setActiveTab] = useState("profile")

  return (
    <Tabs defaultValue="profile" value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="projects">Projects</TabsTrigger>
        <TabsTrigger value="skills">Skills</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="profile" className="mt-6">
        <ProfileForm />
      </TabsContent>
      <TabsContent value="projects" className="mt-6">
        <ProjectsForm />
      </TabsContent>
      <TabsContent value="skills" className="mt-6">
        <SkillsForm />
      </TabsContent>
      <TabsContent value="settings" className="mt-6">
        <SettingsForm />
      </TabsContent>
    </Tabs>
  )
}
