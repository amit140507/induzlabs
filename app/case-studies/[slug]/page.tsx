import { notFound } from "next/navigation";
import { projects } from "../../data/projects";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
    const resolvedParams = await params;
    const project = projects.find((p) => p.slug === resolvedParams.slug);
    if (!project) return { title: "Not Found" };
    return {
        title: `${project.title} | Case Study`,
        description: project.description,
    };
}

export default async function CaseStudyPage({ params }: Props) {
    const resolvedParams = await params;
    const project = projects.find((p) => p.slug === resolvedParams.slug);

    if (!project) {
        notFound();
    }

    return (
        <article className="py-24 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
            <div className="container mx-auto px-4 max-w-4xl tracking-wide">
                <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white/50 hover:text-white transition-colors mb-12"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Case Studies
                </Link>

                <header className="mb-16">
                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary rounded-full border border-primary/20"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
                        {project.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-white/60 leading-relaxed max-w-3xl">
                        {project.description}
                    </p>
                </header>

                <div className={`aspect-video w-full rounded-3xl mb-16 overflow-hidden bg-gradient-to-tr ${project.color} border border-white/10 relative shadow-2xl`}>
                    <div className="absolute inset-0 bg-background/20" />
                    <div className="absolute inset-0 flex items-center justify-center p-12">
                        <div className="w-full h-full border border-white/20 rounded-xl bg-background/40 backdrop-blur-sm shadow-2xl"></div>
                    </div>
                </div>

                <div className="prose prose-invert prose-lg max-w-none mb-16 prose-p:leading-relaxed prose-headings:font-bold prose-a:text-primary">
                    <h2 className="text-3xl font-bold mb-6 border-b border-white/10 pb-4">Overview & Challenge</h2>
                    <p className="text-white/80">{project.content}</p>

                    <h2 className="text-3xl font-bold mt-12 mb-6 border-b border-white/10 pb-4">The Solution</h2>
                    <p className="text-white/80">
                        To address the scaling and usability challenges, we engineered a robust infrastructure using modern web technologies. Focus was placed heavily on immediate feedback during user interactions and graceful edge-case handling.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-12">
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-white text-black hover:bg-white/90 rounded-full transition-colors"
                    >
                        <ExternalLink className="w-4 h-4" /> Visit Live Project
                    </a>
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-white/5 text-white hover:bg-white/10 rounded-full border border-white/10 transition-colors"
                    >
                        <Github className="w-4 h-4" /> View Source Code
                    </a>
                </div>
            </div>
        </article>
    );
}
