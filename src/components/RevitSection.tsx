import { Boxes, Zap, Shield, Workflow } from "lucide-react";
import { motion } from "framer-motion";

const revitFeatures = [
  {
    icon: Boxes,
    title: "Revit Architecture 2025",
    description: "Industry-leading BIM authoring tool for architectural design with advanced modeling capabilities",
    features: [
      "Parametric components",
      "Design iteration automation",
      "Multi-discipline coordination",
    ],
  },
  {
    icon: Workflow,
    title: "Revit Structure 2025",
    description: "Structural engineering solution integrated with architectural models for seamless coordination",
    features: [
      "RCC frame modeling",
      "Foundation design per IS 456",
      "Automated rebar detailing",
    ],
  },
  {
    icon: Zap,
    title: "Dynamo Integration",
    description: "Visual programming for Revit automation, enabling custom workflows and clash resolution",
    features: [
      "Python + Revit API",
      "Automated clash fixing",
      "Custom parameter control",
    ],
  },
  {
    icon: Shield,
    title: "Navisworks Manage",
    description: "Comprehensive project review combining design and construction data for clash detection",
    features: [
      "99% accuracy detection",
      "4D construction simulation",
      "Real-time compliance checks",
    ],
  },
];

const RevitSection = () => {
  return (
    <section id="revit" className="relative py-20 sm:py-32 bg-background">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-secondary/5" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-semibold mb-6">
            Powered by Autodesk Technology
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black mb-6">
            Built on{" "}
            <span className="text-gradient-primary">Autodesk Revit</span>
            <br />
            <span className="text-gradient-secondary">Industry Standard</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Leveraging Autodesk Revit Architecture and Structure 2025 with advanced automation
            through Dynamo and comprehensive coordination via Navisworks
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {revitFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all hover:shadow-xl"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-heading font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 mt-4 pl-4">
                  {feature.features.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Key Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">LOD 350-400</div>
            <div className="text-sm text-muted-foreground">Level of Development</div>
          </div>
          <div className="bg-secondary/5 border border-secondary/20 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-secondary mb-2">IS 456, 875, 13920</div>
            <div className="text-sm text-muted-foreground">Indian Standards Compliance</div>
          </div>
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-accent mb-2">NBC 2016</div>
            <div className="text-sm text-muted-foreground">National Building Code</div>
          </div>
        </motion.div>

        {/* Workflow Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-border rounded-2xl p-8"
        >
          <h3 className="text-2xl font-heading font-bold text-center mb-8">
            Integrated Workflow
          </h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="bg-card border border-primary/30 rounded-xl px-6 py-3 font-semibold text-primary">
              Revit Architecture
            </div>
            <div className="text-2xl text-secondary">→</div>
            <div className="bg-card border border-primary/30 rounded-xl px-6 py-3 font-semibold text-primary">
              Revit Structure
            </div>
            <div className="text-2xl text-secondary">→</div>
            <div className="bg-card border border-secondary/30 rounded-xl px-6 py-3 font-semibold text-secondary">
              Navisworks
            </div>
            <div className="text-2xl text-accent">→</div>
            <div className="bg-card border border-accent/30 rounded-xl px-6 py-3 font-semibold text-accent">
              99% Clash-Free
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RevitSection;
