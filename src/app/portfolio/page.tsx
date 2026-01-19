import { ProjectGrid } from '@/components/portfolio/ProjectGrid';
import { getProjects } from '@/services/wordpress';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Portfolio',
    description: 'Explore our latest work and creative projects at BuenTipo.',
};

export const dynamic = 'force-dynamic';

export default async function PortfolioPage() {
    const projects = await getProjects(1, 12);

    return (
        <main className="min-h-screen p-4 bg-white">
            <ProjectGrid initialProjects={projects} />
        </main>
    );
}
