import Contact from "../components/Contact";

export const metadata = {
    title: "Contact Us | InduzLabs",
    description: "Get in touch with InduzLabs to discuss your next big project.",
};

export default function ContactPage() {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out py-12">
            <div className="container mx-auto px-4 text-center mb-8">
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                    Start a Conversation
                </h1>
                <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
                    Ready to turn your vision into reality? We are currently accepting new projects and would love to hear from you.
                </p>
            </div>
            <Contact />
        </div>
    );
}
