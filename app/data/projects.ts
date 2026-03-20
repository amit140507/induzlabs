export const projects = [
    {
        slug: "e-commerce-reimagined",
        title: "E-Commerce Reimagined",
        description: "A high-performance headless Shopify storefront built with Next.js, resulting in a 40% increase in conversion rate.",
        tags: ["Next.js", "Tailwind", "Shopify API"],
        color: "from-blue-500/20 to-purple-500/20",
        content: "We overhauled a legacy e-commerce platform using Next.js and Shopify's Storefront API. Our new headless architecture delivered sub-second page loads, a highly customizable React-based UI, and an enhanced developer experience. Conversion rates surged by 40% within the first month of deployment. Our solution provided seamless cart synchronization, unified inventory tracking, and dynamic A/B testing scaffolding."
    },
    {
        slug: "fintech-dashboard",
        title: "FinTech Dashboard",
        description: "Real-time analytics dashboard for a crypto trading platform with millisecond latency updates and complex data visualization.",
        tags: ["React", "WebSockets", "D3.js"],
        color: "from-emerald-500/20 to-teal-500/20",
        content: "Tasked with building a performant UI for high-frequency traders, we utilized raw WebSockets for real-time market data streaming and D3.js for rendering complex order book charts. We optimized React rendering extensively to match the speed of the underlying websocket stream, resolving extreme UI freezing and drastically lowering terminal memory usage."
    },
    {
        slug: "ai-writing-assistant",
        title: "AI Writing Assistant",
        description: "SaaS application leveraging OpenAI to generate marketing copy, featuring a rich text editor and subscription management.",
        tags: ["Next.js", "OpenAI", "Stripe"],
        color: "from-orange-500/20 to-red-500/20",
        content: "A complete SaaS product built from scratch. We integrated OpenAI's GPT models to provide context-aware text suggestions directly into a custom block-based text editor crafted with ProseMirror. A comprehensive subscription and identity layer was implemented using Stripe and NextAuth, encapsulating the product in a sleek, visually stunning dark-mode-first aesthetic."
    }
];
