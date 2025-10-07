import { Target, Zap, Smartphone, Bot } from "lucide-react";
import { motion } from "framer-motion";

const solutions = [
  {
    icon: Target,
    title: "Precision Coordination",
    benefits: [
      "99% clash-free delivery",
      "Real-time IS 456 & NBC 2016 compliance",
      "Zero hard clashes guarantee",
    ],
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    borderColor: "border-secondary/30",
  },
  {
    icon: Zap,
    title: "Intelligent Automation",
    benefits: [
      "4-5 days coordinated model (85% faster)",
      "AI clash detection & resolution",
      "Automated rebar detailing per IS 13920",
    ],
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/30",
  },
  {
    icon: Smartphone,
    title: "Digital Excellence",
    benefits: [
      "Automated compliance reporting",
      "4D BIM construction simulation",
      "Mobile AR walkthrough viewing",
    ],
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/30",
  },
  {
    icon: Bot,
    title: "AI Vision System",
    benefits: [
      "Automatic clash categorization",
      "ML-based resolution suggestions",
      "Predictive construction sequencing",
    ],
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    borderColor: "border-secondary/30",
  },
];

const SolutionSection = () => {
  return (
    <section className="relative py-20 sm:py-32 bg-background">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-transparent to-muted/30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black mb-6">
            <span className="text-gradient-secondary">AI-Powered</span>
            <br />
            BIM Excellence
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Revolutionary solution that transforms building coordination with artificial intelligence,
            automation, and digital precision
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className={`relative bg-card border ${solution.borderColor} rounded-2xl p-8 shadow-xl overflow-hidden group cursor-pointer`}
              >
                {/* Background Glow Effect */}
                <div className={`absolute inset-0 ${solution.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-xl ${solution.bgColor} ${solution.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-heading font-bold mb-4 group-hover:text-gradient-secondary transition-all">
                    {solution.title}
                  </h3>

                  {/* Benefits */}
                  <ul className="space-y-3">
                    {solution.benefits.map((benefit, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + i * 0.1, duration: 0.4 }}
                        className="flex items-start gap-3"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${solution.color} mt-2 flex-shrink-0`} />
                        <span className="text-muted-foreground leading-relaxed">{benefit}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Decorative Element */}
                <div className={`absolute -right-8 -bottom-8 w-32 h-32 ${solution.bgColor} rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity`} />
              </motion.div>
            );
          })}
        </div>

        {/* Key Differentiator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-secondary/10 border border-secondary/30 rounded-full shadow-glow">
            <Bot className="w-6 h-6 text-secondary" />
            <span className="text-lg font-semibold">
              First Indian BIM solution with{" "}
              <span className="text-gradient-secondary">IS code compliance</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionSection;
