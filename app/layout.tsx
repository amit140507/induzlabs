import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Premium Web Dev & Design Agency",
  description: "Solo developer & agency portfolio offering premium web development and UI/UX services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <header className="fixed top-0 z-50 w-full border-b border-white/5 glass transition-all duration-300">
          <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="/" className="text-xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
              Induz<span className="text-primary">Labs</span>
            </a>
            <nav className="hidden md:flex gap-6">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Services", href: "/services" },
                { name: "Case Studies", href: "/case-studies" },
                { name: "Contact", href: "/contact" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  {item.name}
                </a>
              ))}
            </nav>
            <a
              href="/contact"
              className="px-4 py-2 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-hover transition-colors shadow-[0_0_15px_rgba(139,92,246,0.3)] hidden md:block"
            >
              Let's Talk
            </a>
          </div>
        </header>
        <main className="flex-1 w-full flex flex-col pt-16">{children}</main>
        <footer className="border-t border-white/5 py-12 mt-12 glass">
          <div className="container mx-auto px-4 flex flex-col items-center gap-6">
            <h3 className="text-lg font-semibold text-white/80">InduzLabs</h3>
            <nav className="flex flex-wrap justify-center gap-4 md:gap-8">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Services", href: "/services" },
                { name: "Case Studies", href: "/case-studies" },
                { name: "Contact", href: "/contact" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-white/50 transition-colors hover:text-white"
                >
                  {item.name}
                </a>
              ))}
            </nav>
            <p className="text-sm text-white/40">© {new Date().getFullYear()} All rights reserved. Crafting digital experiences.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
