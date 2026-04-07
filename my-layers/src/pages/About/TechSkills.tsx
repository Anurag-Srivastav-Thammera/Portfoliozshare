import { InteractiveIconCloud } from "@/components/InteractiveIconCloud";

const slugs = [
    "typescript",
    "javascript",
    "dart",
    "java",
    "react",
    "flutter",
    "android",
    "html5",
    "css3",
    "nodedotjs",
    "express",
    "nextdotjs",
    "prisma",
    "amazonaws",
    "postgresql",
    "firebase",
    "nginx",
    "vercel",
    "testinglibrary",
    "jest",
    "cypress",
    "docker",
    "git",
    "jira",
    "github",
    "gitlab",
    "visualstudiocode",
    "androidstudio",
    "sonarqube",
    "figma",
    "arduino",
    "microsoftazure",
    "bootstrap",
    "c",
    "django",
    "googlecloud",
    "linux",
    "mongodb",
    "mysql",
    "oracle",
    "pandas",
    "python",
    "pytorch",
    "scikitlearn",
    "seaborn",
    "tensorflow",
    "powerbi",
    "r",
    "google",
    "amazon",
    "flask",
    "tailwindcss",
    "openai",
    "pytorch",
    "kubernetes",
    "supabase",
    "amazonaws",

    "android",
    "androidstudio",
    "antdesign",
    "typescript",
    "vercel",
    "visualstudiocode"
];

export const TechSkills = () => {
    return (
        <section className="relative py-32 bg-gradient-to-b from-black via-zinc-950 to-black min-h-[600px]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-6xl font-extralight italic text-white mb-6 tracking-tight">
                        Tech Ecosystem
                    </h2>
                    <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto mb-8 text-center">
                        A constellation of technologies powering my digital creations
                    </p>
                    <div className="flex items-center justify-center">
                        <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                    </div>
                </div>

                <div className="h-[600px] flex items-center justify-center">
                    <InteractiveIconCloud iconSlugs={slugs} />
                </div>
            </div>
        </section>
    );
};
