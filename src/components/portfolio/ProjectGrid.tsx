'use client';

import { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import { Project } from '@/interfaces';
import { loadMoreProjects } from '@/app/actions/portfolio';
import { ImageWithSkeleton } from '@/components/common/ImageWithSkeleton';

interface Props {
    initialProjects: Project[];
}

export const ProjectGrid = ({ initialProjects }: Props) => {
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [page, setPage] = useState(2); // Start loading from second page
    const [ref, inView] = useInView();

    useEffect(() => {
        if (inView) {
            const loadMore = async () => {
                const newProjects = await loadMoreProjects(page);
                if (newProjects.length > 0) {
                    setProjects((prev) => [...prev, ...newProjects]);
                    setPage((prev) => prev + 1);
                }
            };
            loadMore();
        }
    }, [inView, page]);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {projects.map((project, index) => (
                <Link href={`/portfolio/${project.slug}`} key={`${project.id}-${index}`} className="group">
                    <article className="relative aspect-video overflow-hidden bg-gray-100">
                        {project.featuredImage && (
                            <ImageWithSkeleton
                                src={project.featuredImage}
                                alt={project.title}
                                priority={index < 4}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    </article>
                </Link>
            ))}
            {/* Observer Target */}
            <div ref={ref} className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4 h-10 w-full flex justify-center items-center">
                {/* Optional: Add a spinner here if desired, otherwise it's just a trigger */}
                <div className="w-2 h-2 rounded-full bg-gray-200 animate-pulse" />
            </div>
        </div>
    );
};
