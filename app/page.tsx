import type { Metadata } from "next";
import {
  getProjects,
  getSkills,
  getExperiences,
  getProfile,
} from "@/lib/actions";
import ClientPage from "./clientpage";

export const metadata: Metadata = {
  title: "John Doe | Software Engineer",
  description:
    "Software engineer with 5+ years experience building high-performance web and mobile applications that drive business growth.",
  keywords: [
    "software engineer",
    "web developer",
    "mobile developer",
    "full stack developer",
    "react developer",
    "next.js developer",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",

    title: "Afcharides Botsy | Software Engineer",
    description:
      "Software engineer with 5+ years experience building high-performance web and mobile applications that drive business growth.",
    siteName: "Afcharides Botsy Portfolio",
  },
};

export default async function Home() {
  // Récupérer les données côté serveur
  const profile = await getProfile();
  const projects = await getProjects();
  const skills = await getSkills();
  const experiences = await getExperiences();

  // Passer les données au composant client
  return (
    <ClientPage
      profile={profile}
      projects={projects}
      skills={skills}
      experiences={experiences}
    />
  );
}
