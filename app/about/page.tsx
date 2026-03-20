import About from "../components/About";

export const metadata = {
    title: "About Us | InduzLabs",
    description: "Learn more about InduzLabs, our mission, and our engineering philosophy.",
};

export default function AboutPage() {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out py-12">
            <div className="container mx-auto px-4 text-center mb-8">
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                    Who We Are
                </h1>
                <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
                    We combine rigorous software engineering with premium aesthetics to build digital products that stand out.
                </p>
            </div>
            <About />
        </div>
    );
}
