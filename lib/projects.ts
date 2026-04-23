import projects from "@/data/projects.json";

export type Project = {
  slug: string;
  name: string;
  description: string;
  tags: string[];
  github: string;
  live: string;
  screenshots: string[];
};

export function getProjects(): Project[] {
  return projects as Project[];
}
