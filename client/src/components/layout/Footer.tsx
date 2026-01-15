import { Link } from "wouter";
import { Shield, Twitter, Linkedin, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold tracking-tight text-white">
                Analog<span className="text-primary">Guard</span>®
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              The world's first physics-based encryption platform immune to quantum computing and AI attacks.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Platform</h4>
            <ul className="space-y-4">
              <li><Link href="/how-it-works" className="text-sm text-muted-foreground hover:text-primary transition-colors">How It Works</Link></li>
              <li><Link href="/technology" className="text-sm text-muted-foreground hover:text-primary transition-colors">Technology</Link></li>
              <li><Link href="/validation" className="text-sm text-muted-foreground hover:text-primary transition-colors">Validation</Link></li>
              <li><Link href="/patents" className="text-sm text-muted-foreground hover:text-primary transition-colors">Patents</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Solutions</h4>
            <ul className="space-y-4">
              <li><Link href="/use-cases/enterprise" className="text-sm text-muted-foreground hover:text-primary transition-colors">Enterprise</Link></li>
              <li><Link href="/use-cases/government" className="text-sm text-muted-foreground hover:text-primary transition-colors">Government</Link></li>
              <li><Link href="/use-cases/financial" className="text-sm text-muted-foreground hover:text-primary transition-colors">Financial Services</Link></li>
              <li><Link href="/use-cases/infrastructure" className="text-sm text-muted-foreground hover:text-primary transition-colors">Critical Infrastructure</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/company/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/company/team" className="text-sm text-muted-foreground hover:text-primary transition-colors">Leadership</Link></li>
              <li><Link href="/careers" className="text-sm text-muted-foreground hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Analog Guard®. A Signal Advance Inc. Company. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-muted-foreground hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
