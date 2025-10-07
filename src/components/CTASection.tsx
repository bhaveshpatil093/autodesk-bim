import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Send, Download, Calendar } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const CTASection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Demo request submitted! We'll contact you soon.");
      setEmail("");
    }
  };

  return (
    <section id="demo" className="relative py-20 sm:py-32 bg-gradient-mesh">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00D9FF_1px,transparent_1px),linear-gradient(to_bottom,#00D9FF_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black text-white mb-6 drop-shadow-lg">
            Ready to Transform Your
            <br />
            <span className="text-gradient-secondary">BIM Workflow?</span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
            Join the revolution in construction coordination. See our AI-powered platform in action.
          </p>
        </motion.div>

        {/* Main CTA Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-2xl">
            <h3 className="text-2xl font-heading font-bold mb-6 text-center">
              Request a Live Demo
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="h-12"
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12"
                />
              </div>
              <Input
                type="text"
                placeholder="Organization / Company"
                required
                className="h-12"
              />
              <Input
                type="tel"
                placeholder="Phone Number"
                required
                className="h-12"
              />
              <Button
                type="submit"
                variant="hero"
                size="xl"
                className="w-full gap-2"
              >
                <Send className="w-5 h-5" />
                Request Demo
              </Button>
            </form>
            <p className="text-xs text-muted-foreground text-center mt-4">
              We'll respond within 24 hours to schedule your personalized demo
            </p>
          </div>
        </motion.div>

        {/* Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-secondary/50 transition-all hover:shadow-xl group cursor-pointer">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-xl bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-primary transition-all">
                <Download className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg">Download Case Study</h4>
                <p className="text-sm text-muted-foreground">
                  See our 4-story commercial project results
                </p>
              </div>
            </div>
            <Button variant="secondary" className="w-full">
              Download PDF
            </Button>
          </div>

          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-accent/50 transition-all hover:shadow-xl group cursor-pointer">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg">Join Pilot Program</h4>
                <p className="text-sm text-muted-foreground">
                  Early access to our platform with support
                </p>
              </div>
            </div>
            <Button variant="hero" className="w-full">
              Apply Now
            </Button>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-white/70 text-sm"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary rounded-full" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary rounded-full" />
            <span>Free pilot program</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary rounded-full" />
            <span>Full technical support</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
