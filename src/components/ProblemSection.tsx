import { AlertCircle, Clock, AlertTriangle, FileQuestion } from "lucide-react";
import { motion } from "framer-motion";
import problemImage from "@/assets/problem-solution.jpg";

const problems = [
  {
    icon: AlertCircle,
    title: "Manual Coordination",
    description: "15+ meetings per project, architect-structure disconnect, late clash detection",
    color: "text-destructive",
  },
  {
    icon: Clock,
    title: "Time-Intensive",
    description: "45+ days coordination, multiple revision cycles, manual clash checking",
    color: "text-accent",
  },
  {
    icon: AlertTriangle,
    title: "Quality Issues",
    description: "±50mm variations, 40% models have hard clashes, no real-time compliance",
    color: "text-accent",
  },
  {
    icon: FileQuestion,
    title: "Documentation Chaos",
    description: "Manual BOQ, no digital traceability, inconsistent standards",
    color: "text-destructive",
  },
];

const ProblemSection = () => {
  return (
    <section id="problem" className="relative py-20 sm:py-32 bg-muted/30">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${problemImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black mb-6">
            The{" "}
            <span className="text-gradient-accent">₹10,000 Crore</span>
            <br />
            Problem in Indian Construction
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Traditional BIM coordination is costing the Indian construction industry thousands of crores
            in delays, rework, and quality issues
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02, translateY: -5 }}
                className="bg-card border border-border rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-muted ${problem.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-heading font-bold mb-2">{problem.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 p-8 bg-destructive/10 border border-destructive/30 rounded-2xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-destructive mb-2">45+</div>
              <div className="text-sm text-muted-foreground">Days Wasted in Coordination</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-destructive mb-2">40%</div>
              <div className="text-sm text-muted-foreground">Models Have Hard Clashes</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-destructive mb-2">±50mm</div>
              <div className="text-sm text-muted-foreground">Accuracy Variations</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;
