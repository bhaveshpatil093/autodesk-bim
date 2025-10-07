import { motion } from "framer-motion";
import { Code2, Cpu, Eye, Database } from "lucide-react";

const techCategories = [
  {
    category: "BIM Core",
    icon: Code2,
    color: "text-primary",
    bgColor: "bg-primary/10",
    technologies: [
      { name: "Revit Architecture 2025", role: "Architectural BIM authoring" },
      { name: "Revit Structure 2025", role: "Structural engineering" },
      { name: "Navisworks Manage", role: "Clash detection & coordination" },
      { name: "Robot Structural Analysis", role: "FEA & load calculations" },
    ],
  },
  {
    category: "AI/ML Layer",
    icon: Cpu,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    technologies: [
      { name: "Python + Revit API", role: "Automation & integration" },
      { name: "Dynamo for Revit", role: "Visual programming" },
      { name: "TensorFlow", role: "Clash prediction models" },
      { name: "OpenCV", role: "Model analysis & verification" },
    ],
  },
  {
    category: "Visualization",
    icon: Eye,
    color: "text-accent",
    bgColor: "bg-accent/10",
    technologies: [
      { name: "Enscape 3.5", role: "Real-time rendering" },
      { name: "Lumion 12", role: "Architectural visualization" },
      { name: "Twinmotion", role: "AR/VR walkthroughs" },
      { name: "Adobe Creative Suite", role: "Presentation graphics" },
    ],
  },
  {
    category: "Standards & Compliance",
    icon: Database,
    color: "text-primary",
    bgColor: "bg-primary/10",
    technologies: [
      { name: "IS 456:2000", role: "Plain & reinforced concrete code" },
      { name: "IS 875 (Part 1-5)", role: "Design loads for buildings" },
      { name: "IS 13920:2016", role: "Ductile detailing of RCC" },
      { name: "NBC 2016", role: "National Building Code of India" },
    ],
  },
];

const TechnologyStack = () => {
  return (
    <section className="relative py-20 sm:py-32 bg-muted/30">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0A2463_1px,transparent_1px),linear-gradient(to_bottom,#0A2463_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black mb-6">
            Cutting-Edge{" "}
            <span className="text-gradient-primary">Technology Stack</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Enterprise-grade tools and frameworks powering intelligent BIM coordination
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {techCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all hover:shadow-xl"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl ${category.bgColor} ${category.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold">{category.category}</h3>
                </div>

                <div className="space-y-4">
                  {category.technologies.map((tech, techIndex) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.1 + techIndex * 0.05, duration: 0.4 }}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className={`w-2 h-2 rounded-full ${category.color} mt-2 flex-shrink-0`} />
                      <div className="flex-1">
                        <div className="font-semibold text-sm">{tech.name}</div>
                        <div className="text-xs text-muted-foreground">{tech.role}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Integration Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-6 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-border rounded-2xl">
            <div className="text-left">
              <div className="font-heading font-bold text-lg mb-1">Seamless Integration</div>
              <div className="text-sm text-muted-foreground">
                All tools connected through APIs and custom workflows for maximum efficiency
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologyStack;
