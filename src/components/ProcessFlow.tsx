import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Project Setup",
    description: "Define BEP, coordinate system, LOD 350-400 standards",
    deliverable: "BIM Execution Plan",
  },
  {
    number: "02",
    title: "Architectural Design",
    description: "Floor plans, façade design, interiors in Revit Architecture",
    deliverable: "Architectural Model",
  },
  {
    number: "03",
    title: "AI Load Analysis",
    description: "Automated load analysis, column grid optimization",
    deliverable: "Structural Requirements",
  },
  {
    number: "04",
    title: "Structural Modeling",
    description: "RCC frame, foundation, stairs in Revit Structure per IS codes",
    deliverable: "Structural Model",
  },
  {
    number: "05",
    title: "Model Linking",
    description: "Architecture ↔ Structure synchronization and coordination",
    deliverable: "Federated Model",
  },
  {
    number: "06",
    title: "AI Clash Detection",
    description: "Navisworks automated clash tests with ML categorization",
    deliverable: "Clash Report",
  },
  {
    number: "07",
    title: "Quality Validation",
    description: "Review clashes, approve or fix with AI suggestions",
    deliverable: "Coordinated Model",
  },
  {
    number: "08",
    title: "Final Compliance",
    description: "IS standards verification, NBC 2016 compliance check",
    deliverable: "Certified Model",
  },
  {
    number: "09",
    title: "Documentation",
    description: "Construction drawings, BOQ, schedules generation",
    deliverable: "Documentation Set",
  },
  {
    number: "10",
    title: "Visualization",
    description: "Renders, AR walkthrough, 4D construction simulation",
    deliverable: "Client Presentation",
  },
];

const ProcessFlow = () => {
  return (
    <section className="relative py-20 sm:py-32 bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,#00D9FF_1px,transparent_1px),linear-gradient(-45deg,#00D9FF_1px,transparent_1px)] bg-[size:2rem_2rem]" />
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
            How It{" "}
            <span className="text-gradient-secondary">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            10-step intelligent workflow from project setup to final visualization
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent transform -translate-x-1/2" />

          {/* Steps */}
          <div className="space-y-12">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content Card */}
                <div className="flex-1 w-full lg:w-auto">
                  <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all hover:shadow-xl group">
                    <div className="flex items-start gap-4">
                      <div className="text-4xl font-bold text-primary/20 font-mono">
                        {step.number}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-heading font-bold mb-2 group-hover:text-gradient-primary transition-all">
                          {step.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                          {step.description}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-secondary">
                          <CheckCircle2 className="w-4 h-4" />
                          <span className="font-semibold">{step.deliverable}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-secondary border-4 border-background rounded-full shadow-glow z-10 items-center justify-center">
                  <div className="w-3 h-3 bg-primary-foreground rounded-full" />
                </div>

                {/* Spacer */}
                <div className="hidden lg:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 px-8 py-6 bg-gradient-to-r from-secondary/10 to-accent/10 border border-border rounded-2xl">
            <div>
              <div className="text-4xl font-bold text-gradient-secondary mb-1">7 Days</div>
              <div className="text-sm text-muted-foreground">Total Timeline</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border" />
            <div>
              <div className="text-4xl font-bold text-gradient-accent mb-1">85%</div>
              <div className="text-sm text-muted-foreground">Time Saved</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border" />
            <div>
              <div className="text-4xl font-bold text-gradient-secondary mb-1">99%</div>
              <div className="text-sm text-muted-foreground">Clash-Free</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessFlow;
