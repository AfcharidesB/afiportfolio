"use client";

import { useState, useEffect } from "react";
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
import { Switch } from "@/components/ui/switch";
import { DashboardHeader } from "@/components/dashboard-header";
import { deleteExperience, getExperiences } from "@/lib/actions";
import { createExperience, updateExperience } from "@/lib/actions";

interface Achievement {
  id?: string;
  text: string;
  delete?: boolean;
}

interface Experience {
  id: string;
  role: string;
  company: string;
  startDate: Date | string;
  endDate?: Date | string;
  current: boolean;
  achievements: Achievement[];
}

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [activeExperience, setActiveExperience] = useState<Experience | null>(
    null
  );
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function loadExperiences() {
      try {
        const data = await getExperiences();
        // Transform the data to match our interface
        const formattedData =
          data?.map((exp: any) => ({
            ...exp,
            startDate: exp.startDate,
            endDate: exp.endDate,
            achievements: exp.achievements.map((a: any) => ({
              id: a.id,
              text: a.text,
            })),
          })) || [];

        setExperiences(formattedData);
      } catch (error) {
        console.error("Failed to load experiences:", error);
        setExperiences([]);
      } finally {
        setIsLoading(false);
      }
    }

    loadExperiences();
  }, []);

  const addNewExperience = () => {
    const newExperience: Omit<Experience, "id"> = {
      role: "Software Engineer",
      company: "Company Name",
      startDate: new Date().toISOString().split("T")[0],
      current: true,
      achievements: [
        { text: "Describe a key achievement or responsibility" },
        { text: "Describe another achievement with measurable results" },
      ],
    };
    setActiveExperience(newExperience as Experience); // TypeScript workaround
    setIsEditing(true);
  };

  const updateExperienceField = (field: keyof Experience, value: any) => {
    if (!activeExperience) return;

    setActiveExperience({
      ...activeExperience,
      [field]: value,
    });
  };

  const addAchievement = () => {
    if (!activeExperience) return;

    const updatedAchievements = [
      ...activeExperience.achievements,
      { text: "New achievement" },
    ];

    updateExperienceField("achievements", updatedAchievements);
  };

  const updateAchievement = (index: number, text: string) => {
    if (!activeExperience) return;

    const updatedAchievements = [...activeExperience.achievements];
    updatedAchievements[index] = { ...updatedAchievements[index], text };

    updateExperienceField("achievements", updatedAchievements);
  };

  const removeAchievement = (index: number) => {
    if (!activeExperience) return;

    const updatedAchievements = [...activeExperience.achievements];

    // If it has an ID, mark it for deletion instead of removing it from the array
    if (updatedAchievements[index].id) {
      updatedAchievements[index] = {
        ...updatedAchievements[index],
        delete: true,
      };
    } else {
      updatedAchievements.splice(index, 1);
    }

    updateExperienceField(
      "achievements",
      updatedAchievements.filter((a) => !a.delete)
    );
  };

  const saveExperience = async () => {
    if (!activeExperience) return;

    const { id, ...experienceData } = activeExperience;

    const formattedExperience = {
      ...experienceData,
      startDate: new Date(activeExperience.startDate).toISOString(),
      endDate: activeExperience.endDate
        ? new Date(activeExperience.endDate).toISOString()
        : undefined,
      achievements: activeExperience.achievements
        .filter((a) => !a.delete)
        .map((a) => a.text),
    };

    try {
      setIsSaving(true);
      let savedExperience: Experience;
      const isNew = !activeExperience.id;
      if (isNew) {
        savedExperience = await createExperience(formattedExperience);
        setExperiences([
          ...experiences,
          {
            ...savedExperience,
            endDate:
              savedExperience.endDate === null
                ? undefined
                : savedExperience.endDate,
          } as Experience,
        ]);
      } else {
        savedExperience = await updateExperience(
          activeExperience.id,
          formattedExperience
        );
        setExperiences(
          experiences.map((exp) =>
            exp.id === savedExperience.id
              ? {
                  ...savedExperience,
                  endDate:
                    savedExperience.endDate === null
                      ? undefined
                      : savedExperience.endDate,
                }
              : exp
          )
        );
      }
      setActiveExperience(
        savedExperience.endDate === null
          ? { ...savedExperience, endDate: undefined }
          : savedExperience
      );
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to save experience:", error);
      alert("An error occurred while saving the experience.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    if (
      confirm(
        "Are you sure you want to delete this experience? This action cannot be undone."
      )
    ) {
      try {
        await deleteExperience(id);
        setExperiences(experiences.filter((exp) => exp.id !== id));
        if (activeExperience?.id === id) {
          setActiveExperience(null);
          setIsEditing(false);
        }
      } catch (error) {
        console.error("Failed to delete experience:", error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <DashboardHeader
          title="Experience"
          description="Manage your professional experience"
        />
        <div className="flex items-center justify-center h-64">
          <p>Loading experience data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Experience"
        description="Manage your professional experience"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <Button
            onClick={addNewExperience}
            className="w-full flex items-center gap-2"
          >
            <Plus className="h-4 w-4" /> Add New Experience
          </Button>

          <div className="space-y-2">
            {experiences.map((experience) => (
              <div
                key={experience.id}
                className={`p-3 border rounded-md cursor-pointer ${
                  activeExperience?.id === experience.id
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                    : "border-zinc-200 dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-700"
                }`}
                onClick={() => {
                  setActiveExperience(experience);
                  setIsEditing(false);
                }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{experience.role}</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteExperience(experience.id);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {experience.company}
                </p>
              </div>
            ))}

            {experiences.length === 0 && (
              <div className="p-6 text-center border border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg">
                <p className="text-zinc-500 dark:text-zinc-400 mb-4">
                  No experience entries yet
                </p>
                <Button
                  onClick={addNewExperience}
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Plus className="h-4 w-4" /> Add Your First Experience
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          {activeExperience ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {isEditing ? (
                    <Input
                      value={activeExperience.role}
                      onChange={(e) =>
                        updateExperienceField("role", e.target.value)
                      }
                      className="font-bold"
                    />
                  ) : (
                    activeExperience.role
                  )}

                  {!isEditing ? (
                    <Button onClick={() => setIsEditing(true)}>
                      Edit Experience
                    </Button>
                  ) : (
                    <Button onClick={saveExperience} disabled={isSaving}>
                      {isSaving ? "Saving..." : "Save Changes"}
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-6">
                {isEditing ? (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        value={activeExperience.company}
                        onChange={(e) =>
                          updateExperienceField("company", e.target.value)
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="startDate">Start Date</Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={
                            typeof activeExperience.startDate === "string"
                              ? activeExperience.startDate
                              : activeExperience.startDate instanceof Date
                              ? activeExperience.startDate.toISOString()
                              : (String(activeExperience.startDate)
                                  ?.toString()
                                  ?.split("T")[0] as string)
                          }
                          onChange={(e) =>
                            updateExperienceField("startDate", e.target.value)
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="endDate">End Date</Label>
                          <div className="flex items-center space-x-2">
                            <Switch
                              id="current"
                              checked={activeExperience.current}
                              onCheckedChange={(checked) => {
                                updateExperienceField("current", checked);
                                if (checked) {
                                  updateExperienceField("endDate", undefined);
                                }
                              }}
                            />
                            <Label htmlFor="current" className="text-sm">
                              Current
                            </Label>
                          </div>
                        </div>
                        <Input
                          id="endDate"
                          type="date"
                          value={
                            activeExperience.endDate &&
                            typeof activeExperience.endDate === "string"
                              ? activeExperience.endDate
                              : activeExperience.endDate
                              ? activeExperience.endDate instanceof Date
                                ? activeExperience.startDate instanceof Date
                                  ? activeExperience.startDate.toISOString()
                                  : activeExperience.startDate
                                : new Date(activeExperience.startDate)
                                    .toISOString()
                                    .split("T")[0]
                                    ?.toString()
                                    ?.split("T")[0]
                              : ""
                          }
                          onChange={(e) =>
                            updateExperienceField("endDate", e.target.value)
                          }
                          disabled={activeExperience.current}
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label>Achievements</Label>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={addAchievement}
                          className="flex items-center gap-1"
                        >
                          <Plus className="h-3 w-3" /> Add Achievement
                        </Button>
                      </div>

                      <div className="space-y-4">
                        {activeExperience.achievements
                          .filter((a) => !a.delete)
                          .map((achievement, index) => (
                            <div key={index} className="flex gap-2">
                              <Textarea
                                value={achievement.text}
                                onChange={(e) =>
                                  updateAchievement(index, e.target.value)
                                }
                                placeholder="Describe your achievement with measurable results"
                                className="flex-1"
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeAchievement(index)}
                                className="h-10 w-10 text-red-500"
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">
                                  Remove achievement
                                </span>
                              </Button>
                            </div>
                          ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                        Company
                      </h3>
                      <p>{activeExperience.company}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                        Period
                      </h3>
                      <p>
                        {typeof activeExperience.startDate === "string"
                          ? new Date(
                              activeExperience.startDate
                            ).toLocaleDateString()
                          : activeExperience.startDate.toLocaleDateString()}{" "}
                        -{" "}
                        {activeExperience.current
                          ? "Present"
                          : activeExperience.endDate
                          ? typeof activeExperience.endDate === "string"
                            ? new Date(
                                activeExperience.endDate
                              ).toLocaleDateString()
                            : activeExperience.endDate.toLocaleDateString()
                          : "Present"}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                        Achievements
                      </h3>
                      <ul className="space-y-2">
                        {activeExperience.achievements
                          .filter((a) => !a.delete)
                          .map((achievement, index) => (
                            <li key={index} className="flex items-start">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 mr-2" />
                              <span>{achievement.text}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  </>
                )}
              </CardContent>

              <CardFooter className="flex justify-between">
                {isEditing ? (
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                ) : (
                  <div></div>
                )}
              </CardFooter>
            </Card>
          ) : (
            <div className="flex flex-col items-center justify-center h-[400px] border border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg p-6 text-center">
              <h3 className="text-xl font-medium mb-2">
                No Experience Selected
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 mb-6">
                Select an experience from the list or create a new one to get
                started.
              </p>
              <Button
                onClick={addNewExperience}
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" /> Add New Experience
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
