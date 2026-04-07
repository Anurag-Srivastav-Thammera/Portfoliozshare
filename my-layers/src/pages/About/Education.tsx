import { GraduationCap, School } from "lucide-react";

const educationData = [
    {
        school: "KL University, Hyderabad",
        degree: "B.Tech in Artificial Intelligence",
        period: "2021 - 2025",
        description: "Specialized in Deep Learning, Computer Vision, and Natural Language Processing. Active member of the AI Research Club and Robotics Society.",
        icon: GraduationCap,
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
        borderColor: "border-blue-500/20"
    },
    {
        school: "SR Edu Center",
        degree: "Intermediate, MPC",
        period: "2019 - 2021",
        description: "Focused on Mathematics, Physics, and Chemistry. Achieved top percentile in competitive examinations.",
        icon: School,
        color: "text-purple-400",
        bgColor: "bg-purple-500/10",
        borderColor: "border-purple-500/20"
    }
];

export const Education = () => {
    return (
        <section className="py-20 bg-black relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-10 w-72 h-72 bg-blue-500/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-purple-500/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                        Education
                    </h2>
                    <div className="flex items-center justify-center">
                        <div className="h-px w-24 bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />
                    </div>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neutral-800 to-transparent" />

                        <div className="space-y-12">
                            {educationData.map((edu, index) => (
                                <div
                                    key={index}
                                    className="relative flex gap-8 group"
                                >
                                    {/* Icon Bubble */}
                                    <div className={`relative z-10 flex-shrink-0 w-16 h-16 rounded-2xl ${edu.bgColor} border ${edu.borderColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                                        <edu.icon className={`w-8 h-8 ${edu.color}`} />
                                    </div>

                                    {/* Content Card */}
                                    <div className="flex-1 bg-neutral-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all duration-300 group-hover:bg-neutral-900/80">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                            <h3 className="text-xl font-semibold text-white">
                                                {edu.school}
                                            </h3>
                                            <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-neutral-400 border border-white/5">
                                                {edu.period}
                                            </span>
                                        </div>

                                        <h4 className={`text-lg ${edu.color} mb-3 font-medium`}>
                                            {edu.degree}
                                        </h4>

                                        <p className="text-neutral-400 leading-relaxed font-light text-sm">
                                            {edu.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
