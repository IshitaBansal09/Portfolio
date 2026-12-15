import { motion } from "framer-motion";
import { Calendar, Briefcase, MapPin } from "lucide-react";

const experienceData = [
  {
    role: "Agentic Software Engineer Intern",
    company: "Tesslate",
    location: "Remote",
    year: "May 2026 – July 2026",
    type: "Internship",
    emoji: "🤖",
    color: "from-purple-500 to-blue-400",
    borderColor: "border-purple-500/30",
    accentColor: "text-purple-400",
    bgAccent: "bg-purple-500/10",
    points: [
      "Contributing to OpenSail, an open-source platform for building, deploying, and governing AI agents, workflows, and automations.",
      "Working alongside the founding engineering team on agentic AI systems, backend services, testing workflows, and enterprise-grade AI tooling in a fast-paced startup environment.",
    ],
    tags: ["Agentic AI", "Backend Systems", "Testing", "AI Tooling"],
  },
];

export default function Experience() {
  return (
    <section className="py-28 bg-[#020617] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/4 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-medium text-purple-400 bg-purple-400/10 border border-purple-400/20 px-4 py-1.5 rounded-full mb-5">
            Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Work{" "}
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-md mx-auto">
            Where curiosity met code in the real world.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/60 via-blue-500/40 to-transparent md:-translate-x-px" />

          <div className="space-y-12">
            {experienceData.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                className={`relative flex flex-col md:flex-row gap-6 ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 top-6 md:-translate-x-1/2 z-10">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${exp.color} ring-4 ring-gray-950 shadow-lg`} />
                </div>

                {/* Card */}
                <div className={`w-full md:w-[calc(50%-2rem)] ml-14 md:ml-0 ${i % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}>
                  <div className={`bg-gray-900/70 border ${exp.borderColor} rounded-2xl p-7 hover:bg-gray-900/90 hover:border-opacity-60 transition-all duration-300 group`}>

                    {/* Header */}
                    <div className="flex items-start gap-3 mb-4">
                      <span className="text-3xl mt-0.5">{exp.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-white leading-tight">{exp.role}</h3>
                        <p className={`text-sm font-medium mt-0.5 ${exp.accentColor}`}>{exp.company}</p>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="space-y-1.5 mb-4 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                          {exp.year}
                        </span>
                        <span className={`flex items-center gap-1.5 font-semibold ${exp.accentColor}`}>
                          <Briefcase className="w-3.5 h-3.5" />
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    {/* Points */}
                    <ul className="space-y-2 mb-5">
                      {exp.points.map((point, idx) => (
                        <li
                          key={idx}
                          className="text-gray-400 text-sm leading-relaxed border-l-2 border-gray-700 pl-3 italic"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium ${exp.bgAccent} ${exp.accentColor} border border-current/20`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Year label on the other side (desktop only) */}
                <div className={`hidden md:flex w-[calc(50%-2rem)] items-start pt-7 ${i % 2 === 0 ? "justify-end pr-8" : "justify-start pl-8"}`}>
                  <span className="text-gray-500 text-sm font-mono">{exp.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
