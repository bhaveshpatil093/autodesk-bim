import { Github, Linkedin, Youtube, Mail, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-primary text-primary-foreground py-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00D9FF_1px,transparent_1px),linear-gradient(to_bottom,#00D9FF_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-secondary">BIM.ai</h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              AI-powered BIM coordination platform transforming Indian construction with intelligent
              automation and precision.
            </p>
            <div className="pt-2">
              <div className="text-xs text-primary-foreground/60">Smart India Hackathon 2025</div>
              <div className="text-sm font-mono text-secondary">SIH25098</div>
              <div className="text-xs text-primary-foreground/60 mt-1">Organization: Autodesk</div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#problem" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  The Problem
                </a>
              </li>
              <li>
                <a href="#solution" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  Our Solution
                </a>
              </li>
              <li>
                <a href="#impact" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  Impact Metrics
                </a>
              </li>
              <li>
                <a href="#demo" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  Request Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-heading font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  Research Papers
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-secondary transition-smooth">
                  GitHub Repository
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-heading font-bold mb-4">Connect</h4>
            <div className="flex gap-3 mb-6">
              <a
                href="#"
                className="p-2 bg-primary-foreground/10 hover:bg-secondary rounded-lg transition-smooth group"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-primary-foreground group-hover:text-primary" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary-foreground/10 hover:bg-secondary rounded-lg transition-smooth group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-primary-foreground group-hover:text-primary" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary-foreground/10 hover:bg-secondary rounded-lg transition-smooth group"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 text-primary-foreground group-hover:text-primary" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary-foreground/10 hover:bg-secondary rounded-lg transition-smooth group"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-primary-foreground group-hover:text-primary" />
              </a>
            </div>
            <div className="text-sm text-primary-foreground/80">
              <div className="mb-1">Contact: team@bim.ai</div>
              <div>Phone: +91 98765 43210</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <div className="text-primary-foreground/60">
            © 2025 BIM.ai. All rights reserved. | Privacy Policy | Terms of Service
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="text-primary-foreground hover:text-secondary hover:bg-primary-foreground/10"
          >
            <ArrowUp className="w-4 h-4 mr-2" />
            Back to Top
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
