import type { CollectionEntry } from "astro:content";
import projectsData from "../config/projects.json";
import type { Project, ProjectStatus, ProjectsConfig } from "../types/config";
import { getSortedPosts } from "./content-utils";
import { url } from "./url-utils";

export const projectsConfig = projectsData as ProjectsConfig;

export type ProjectWithPosts = Project & {
	/** Posts tagged with this project, oldest first so the story reads in order. */
	posts: CollectionEntry<"posts">[];
};

const statusLabels: Record<ProjectStatus, string> = {
	new: "New",
	relaunched: "Relaunched",
	active: "Active",
	archived: "Archived",
};

export function getProjectStatusLabel(project: Project): string {
	if (project.status === "new" && project.since) {
		return `New in ${project.since}`;
	}
	return statusLabels[project.status];
}

export function getProjectById(id: string): Project | undefined {
	return projectsConfig.projects.find((p) => p.id === id);
}

export function getProjectUrl(id: string): string {
	return url(`/projects/#${id}`);
}

export async function getProjectsWithPosts(): Promise<ProjectWithPosts[]> {
	const posts = await getSortedPosts();
	const known = new Set(projectsConfig.projects.map((p) => p.id));

	for (const post of posts) {
		for (const id of post.data.projects) {
			if (!known.has(id)) {
				throw new Error(
					`Post "${post.slug}" lists unknown project "${id}". Add it to src/config/projects.json or fix the id.`,
				);
			}
		}
	}

	return projectsConfig.projects.map((project) => ({
		...project,
		posts: posts
			.filter((post) => post.data.projects.includes(project.id))
			.sort(
				(a, b) =>
					new Date(a.data.published).getTime() -
					new Date(b.data.published).getTime(),
			),
	}));
}
