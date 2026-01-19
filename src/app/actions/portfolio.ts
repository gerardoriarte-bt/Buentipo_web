'use server';

import { getProjects } from '@/services/wordpress';

export async function loadMoreProjects(page: number) {
    const projects = await getProjects(page);
    return projects;
}
