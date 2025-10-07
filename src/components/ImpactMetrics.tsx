import { TrendingDown, Target, DollarSign, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface MetricProps {
  icon: typeof TrendingDown;
  value: string;
  label: string;
  description: string;
  color: string;
  bgColor: string;
  targetNumber: number;
  suffix: string;
  delay: number;
}

const AnimatedCounter = ({ targetNumber, suffix, delay }: { targetNumber: number; suffix: string; delay: number }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!hasAnimated) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = targetNumber / steps;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        setCount(Math.min(Math.round(increment * currentStep), targetNumber));

        if (currentStep >= steps) {
          clearInterval(timer);
          setHasAnimated(true);
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [hasAnimated, targetNumber]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const MetricCard = ({ icon: Icon, value, label, description, color, bgColor, targetNumber, suffix, delay }: MetricProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ scale: 1.05, translateY: -10 }}
      className={`relative bg-card border border-border rounded-2xl p-8 shadow-xl overflow-hidden group cursor-pointer`}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 ${bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      <div className="relative z-10 space-y-4">
        {/* Icon */}
        <div className={`inline-flex p-3 rounded-xl ${bgColor} ${color} group-hover:scale-110 transition-transform`}>
          <Icon className="w-6 h-6" />
        </div>

        {/* Value */}
        <div className={`text-5xl sm:text-6xl font-bold ${color} font-mono`}>
          <AnimatedCounter targetNumber={targetNumber} suffix={suffix} delay={delay} />
        </div>

        {/* Label */}
        <div className="text-xl font-heading font-bold">{label}</div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>

      {/* Decorative Element */}
      <div className={`absolute -right-8 -bottom-8 w-40 h-40 ${bgColor} rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity`} />
    </motion.div>
  );
};

const ImpactMetrics = () => {
  const metrics = [
    {
      icon: TrendingDown,
      value: "85%",
      label: "Time Reduction",
      description: "45 days → 7 days coordination timeline with AI automation",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      targetNumber: 85,
      suffix: "%",
      delay: 0,
    },
    {
      icon: Target,
      value: "99%",
      label: "Accuracy Rate",
      description: "Zero hard clashes, validated coordination with real-time compliance",
      color: "text-accent",
      bgColor: "bg-accent/10",
      targetNumber: 99,
      suffix: "%",
      delay: 0.1,
    },
    {
      icon: DollarSign,
      value: "60%",
      label: "Cost Savings",
      description: "Reduced rework, optimized materials, efficient workflows",
      color: "text-accent",
      bgColor: "bg-accent/10",
      targetNumber: 60,
      suffix: "%",
      delay: 0.2,
    },
    {
      icon: CheckCircle,
      value: "100%",
      label: "IS Compliance",
      description: "IS 456, IS 875, IS 13920, NBC 2016 automated verification",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      targetNumber: 100,
      suffix: "%",
      delay: 0.3,
    },
  ];

  return (
    <section className="relative py-20 sm:py-32 bg-muted/30">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00D9FF_1px,transparent_1px),linear-gradient(to_bottom,#00D9FF_1px,transparent_1px)] bg-[size:4rem_4rem]" />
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
            Measurable{" "}
            <span className="text-gradient-secondary">Impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real results from pilot projects and validation testing across 5 construction sites
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>

        {/* Additional Context */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-6 bg-card border border-secondary/30 rounded-2xl shadow-glow">
            <div className="text-4xl font-bold text-gradient-secondary">₹12 Lakh+</div>
            <div className="text-left">
              <div className="font-semibold">Average Savings Per Project</div>
              <div className="text-sm text-muted-foreground">Based on 4-story commercial building</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
