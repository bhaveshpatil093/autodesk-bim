import { Button } from "@/components/ui/button";
import { Play, FileText, ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-bim.jpg";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-90" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      {/* Floating Grid Lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00D9FF_1px,transparent_1px),linear-gradient(to_bottom,#00D9FF_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-secondary/50 rounded-full text-secondary text-sm font-medium shadow-glow"
          >
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse-slow" />
            Smart India Hackathon 2025 | SIH25098
          </motion.div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-black leading-tight">
            <span className="text-white drop-shadow-lg">Transform Building Design</span>
            <br />
            <span className="text-white drop-shadow-lg">with </span>
            <span className="text-gradient-secondary drop-shadow-lg">AI-Powered</span>
            <br />
            <span className="text-white drop-shadow-lg">BIM Coordination</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl max-w-3xl mx-auto leading-relaxed text-white/90 drop-shadow-md">
            Powered by <span className="text-accent font-bold">Autodesk Revit</span>. 
            Reduce coordination time by <span className="text-accent font-bold">85%</span>.
            Deliver <span className="text-secondary font-bold">99%</span> clash-free models.
          </p>

          {/* Stats Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-6 sm:gap-8 text-sm sm:text-base"
          >
            <div className="flex items-center gap-2">
              <span className="text-accent font-mono font-bold text-lg drop-shadow-md">45 days → 7 days</span>
            </div>
            <span className="text-white/30">|</span>
            <div className="flex items-center gap-2">
              <span className="text-secondary font-mono font-bold text-lg drop-shadow-md">99% Accuracy</span>
            </div>
            <span className="text-white/30">|</span>
            <div className="flex items-center gap-2">
              <span className="text-accent font-mono font-bold text-lg drop-shadow-md">60% Cost Savings</span>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Button variant="hero" size="xl" className="gap-2">
              <Play className="w-5 h-5" />
              Watch Demo
            </Button>
            <Button variant="hero-outline" size="xl" className="gap-2">
              <FileText className="w-5 h-5" />
              View Documentation
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="pt-12"
          >
            <a
              href="#revit"
              className="inline-flex flex-col items-center gap-2 text-white/70 hover:text-secondary transition-smooth group"
            >
              <span className="text-sm drop-shadow-md">Discover More</span>
              <ArrowDown className="w-5 h-5 animate-bounce drop-shadow-md" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Cards - Animated Stats */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="hidden lg:block absolute left-8 top-1/3 bg-card/90 backdrop-blur-sm border border-secondary/30 rounded-xl p-4 shadow-glow"
      >
        <div className="text-sm text-muted-foreground">Coordination Time</div>
        <div className="text-3xl font-bold text-gradient-secondary">-85%</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="hidden lg:block absolute right-8 top-1/2 bg-card/90 backdrop-blur-sm border border-accent/30 rounded-xl p-4 shadow-accent"
      >
        <div className="text-sm text-muted-foreground">Cost Reduction</div>
        <div className="text-3xl font-bold text-gradient-accent">₹12L+</div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
