import Services from "../components/Services";

export const metadata = {
    title: "Services | InduzLabs",
    description: "Explore the web development, UI/UX, and performance optimization services we offer.",
};

export default function ServicesPage() {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out py-12">
            <div className="container mx-auto px-4 text-center mb-8">
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                    What We Do
                </h1>
                <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
                    From pixel-perfect frontends to robust backend architectures, we handle the entire lifecycle of your digital product.
                </p>
            </div>
            <Services />
        </div>
    );
}
