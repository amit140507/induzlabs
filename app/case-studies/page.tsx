import Portfolio from "../components/Portfolio";

export const metadata = {
    title: "Case Studies | InduzLabs",
    description: "A showcase of our best web development projects and case studies.",
};

export default function CaseStudiesPage() {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out py-12">
            <div className="container mx-auto px-4 text-center mb-8">
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-gradient">
                    Our Capstone Work
                </h1>
                <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
                    Dive deep into the challenges we've solved and the solutions we've architected for our clients.
                </p>
            </div>
            <Portfolio />
        </div>
    );
}
