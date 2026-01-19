import { getProjectBySlug } from '@/services/wordpress';
import Link from 'next/link';
import { ImageWithSkeleton } from '@/components/common/ImageWithSkeleton';

export const dynamic = 'force-dynamic';

interface Props {
    params: {
        slug: string;
    };
}

export default async function ProjectPage({ params }: Props) {
    const project = await getProjectBySlug(params.slug);

    if (!project) {
        return (
            <main className="min-h-screen p-24 flex flex-col items-center justify-center">
                <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                <Link href="/portfolio" className="text-blue-600 hover:underline">
                    Return to Portfolio
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white text-black">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Left Column: Info (Sticky) */}
                <div className="p-8 md:p-12 lg:px-24 lg:pt-24 lg:pb-4 lg:h-screen lg:sticky lg:top-0 lg:overflow-y-auto flex flex-col hide-scrollbar">
                    <Link href="/portfolio" className="inline-block mb-12 text-gray-500 hover:text-black transition-colors font-sf-mono">
                        ← Back to Portfolio
                    </Link>

                    <h1 className="text-5xl 2xl:text-7xl font-denton font-light mb-8">{project.title}</h1>

                    <div
                        className="prose prose-lg max-w-none font-sf-mono text-sm leading-relaxed mb-16 text-gray-800"
                        dangerouslySetInnerHTML={{ __html: project.content }}
                    />

                    {/* Awards */}
                    {project.awards && project.awards.length > 0 && (
                        <div className="mb-12">
                            <h3 className="text-xl font-bold mb-6 font-denton">Awards</h3>
                            <div className="flex flex-wrap gap-8 items-center">
                                {project.awards.map((award, index) => (
                                    <img key={index} src={award} alt="Award" className="h-8 md:h-10 object-contain" />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Credits */}
                    {project.credits && project.credits.length > 0 && (
                        <div className="mt-auto">
                            <h3 className="text-xl font-bold mb-6 font-denton">Credits</h3>
                            <div className="grid grid-cols-2 gap-y-8 gap-x-4">
                                {project.credits.map((credit, index) => (
                                    <div key={index}>
                                        <p className="font-sf-mono text-xs uppercase text-gray-400 mb-1">{credit.role}</p>
                                        <p className="font-sf-mono text-sm whitespace-pre-line">{credit.name}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column: Gallery (Scrollable) */}
                <div className="p-4 md:p-8 lg:p-0 lg:pt-24 lg:pr-4 lg:pb-4 flex flex-col gap-4">
                    {/* Video or Featured Image First */}
                    {project.vimeoId ? (
                        <div className="w-full relative aspect-video bg-black">
                            <iframe
                                src={`https://player.vimeo.com/video/${project.vimeoId}?autoplay=1&loop=1&title=0&byline=0&portrait=0`}
                                className="absolute top-0 left-0 w-full h-full"
                                allow="autoplay; fullscreen; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    ) : (
                        project.featuredImage && (
                            <div className="w-full relative aspect-video">
                                <ImageWithSkeleton
                                    src={project.featuredImage}
                                    alt={project.title}
                                    priority
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )
                    )}

                    {/* Gallery Images */}
                    {project.gallery?.map((img, index) => (
                        <div key={index} className="w-full relative aspect-video">
                            <ImageWithSkeleton
                                src={img}
                                alt={`${project.title} gallery ${index}`}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}

                    {/* Fallback space if no gallery */}
                    {!project.gallery && <div className="h-screen bg-gray-50 flex items-center justify-center font-sf-mono text-gray-400">More content coming soon</div>}
                </div>
            </div>
        </main>
    );
}
