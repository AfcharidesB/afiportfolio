"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma"; // Assurez-vous que ce chemin est correct

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!; // Remplacez par votre mot de passe d'administration

// Fonction de login
export async function login(password: string) {
  const trimmedPassword = password.trim();

  if (trimmedPassword === ADMIN_PASSWORD) {
    (await cookies()).set("auth", "true", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 semaine
      path: "/",
    });
    return { success: true };
  }

  console.log(
    `Input password length: ${trimmedPassword.length}, Expected length: ${ADMIN_PASSWORD.length}`
  );

  return { success: false };
}

// Fonction de logout
export async function logout() {
  (await cookies()).set("auth", "", {
    expires: new Date(0),
    path: "/",
  });
  redirect("/login");
}

// Créer un projet
export async function createProject(project: {
  title: string;
  description: string;
  fullDescription: string;
  technologies: string;
  link: string;
  githubLink?: string;
  image: string;
  screenshots: string[];
}) {
  try {
    return await prisma.project.create({
      data: project,
    });
  } catch (error) {
    console.error("Error creating project:", error);
    throw new Error("Failed to create project");
  }
}

// Mettre à jour un projet
export async function updateProject(
  id: string,
  project: {
    title: string;
    description: string;
    fullDescription: string;
    technologies: string;
    link: string;
    githubLink?: string;
    image: string;
    screenshots: string[];
  }
) {
  try {
    return await prisma.project.update({
      where: { id },
      data: project,
    });
  } catch (error) {
    console.error(`Error updating project ${id}:`, error);
    throw new Error("Failed to update project");
  }
}

// Supprimer un projet
export async function deleteProject(id: string) {
  try {
    return await prisma.project.delete({
      where: { id },
    });
  } catch (error) {
    console.error(`Error deleting project ${id}:`, error);
    throw new Error("Failed to delete project");
  }
}

// Récupérer tous les projets
export async function getProjects() {
  try {
    return await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

// Récupérer un projet par ID
export async function getProject(id: string) {
  try {
    return await prisma.project.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error(`Error fetching project ${id}:`, error);
    return null;
  }
}

// Récupérer toutes les compétences
export async function getSkills() {
  try {
    return await prisma.skill.findMany({
      orderBy: { category: "asc" },
    });
  } catch (error) {
    console.error("Error fetching skills:", error);
    return [];
  }
}

// Créer une compétence
export async function createSkill(data: { name: string; category: string }) {
  try {
    const skill = await prisma.skill.create({ data });
    revalidatePath("/dashboard/skills");
    return skill;
  } catch (error) {
    console.error("Error creating skill:", error);
    throw new Error("Failed to create skill");
  }
}

// Mettre à jour une compétence
export async function updateSkill(
  id: string,
  data: { name: string; category: string }
) {
  try {
    const skill = await prisma.skill.update({
      where: { id },
      data,
    });
    revalidatePath("/dashboard/skills");
    return skill;
  } catch (error) {
    console.error(`Error updating skill ${id}:`, error);
    throw new Error("Failed to update skill");
  }
}

// Supprimer une compétence
export async function deleteSkill(id: string) {
  try {
    await prisma.skill.delete({ where: { id } });
    revalidatePath("/dashboard/skills");
    return { success: true };
  } catch (error) {
    console.error(`Error deleting skill ${id}:`, error);
    throw new Error("Failed to delete skill");
  }
}

// Récupérer toutes les expériences
export async function getExperiences() {
  try {
    return await prisma.experience.findMany({
      orderBy: { startDate: "desc" },
      include: { achievements: true },
    });
  } catch (error) {
    console.error("Error fetching experiences:", error);
    return [];
  }
}

// Créer une expérience (sans id)
export async function createExperience(data: {
  role: string;
  company: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  achievements: string[];
}) {
  try {
    const experience = await prisma.experience.create({
      data: {
        role: data.role,
        company: data.company,
        startDate: new Date(data.startDate),
        endDate: data.endDate ? new Date(data.endDate) : null,
        current: data.current,
        achievements: {
          create: data.achievements.map((text) => ({ text })),
        },
      },
      include: { achievements: true },
    });
    revalidatePath("/dashboard/experience");
    return experience;
  } catch (error) {
    console.error("Error creating experience:", error);
    throw new Error("Failed to create experience");
  }
}

// Mettre à jour une expérience
export async function updateExperience(
  id: string,
  data: {
    role: string;
    company: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    achievements: string[];
  }
) {
  try {
    // Supprime tous les achievements existants puis les recrée (simple et efficace)
    await prisma.achievement.deleteMany({ where: { experienceId: id } });

    const experience = await prisma.experience.update({
      where: { id },
      data: {
        role: data.role,
        company: data.company,
        startDate: new Date(data.startDate),
        endDate: data.endDate ? new Date(data.endDate) : null,
        current: data.current,
        achievements: {
          create: data.achievements.map((text) => ({ text })),
        },
      },
      include: { achievements: true },
    });
    revalidatePath("/dashboard/experience");
    return experience;
  } catch (error) {
    console.error("Error updating experience:", error);
    throw new Error("Failed to update experience");
  }
}

// Supprimer une expérience
export async function deleteExperience(id: string) {
  try {
    await prisma.experience.delete({ where: { id } });
    revalidatePath("/dashboard/experience");
    return { success: true };
  } catch (error) {
    console.error("Error deleting experience:", error);
    throw new Error("Failed to delete experience");
  }
}

// Sauvegarder ou mettre à jour un profil
export async function saveProfile(data: {
  name: string;
  title: string;
  email: string;
  bio: string;
  location?: string;
  website?: string;
}) {
  try {
    const existingProfile = await prisma.profile.findFirst();

    if (existingProfile) {
      return await prisma.profile.update({
        where: { id: existingProfile.id },
        data,
      });
    } else {
      return await prisma.profile.create({ data });
    }
  } catch (error) {
    console.error("Error saving profile:", error);
    throw new Error("Failed to save profile");
  }
}

// Récupérer le profil
export async function getProfile() {
  try {
    return await prisma.profile.findFirst();
  } catch (error) {
    console.error("Error fetching profile:", error);
    throw new Error("Failed to fetch profile");
  }
}
