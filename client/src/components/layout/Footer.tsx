import { Link } from "wouter";
import { Shield, ExternalLink } from "lucide-react";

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
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>OTC:</span>
              <a 
                href="https://www.otcmarkets.com/stock/SIGL/overview" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 font-medium"
              >
                SIGL <ExternalLink className="w-3 h-3 inline" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Technology</h4>
            <ul className="space-y-4">
              <li><Link href="/how-it-works" className="text-sm text-muted-foreground hover:text-primary transition-colors">How It Works</Link></li>
              <li><Link href="/solutions" className="text-sm text-muted-foreground hover:text-primary transition-colors">Solutions</Link></li>
              <li><Link href="/use-cases" className="text-sm text-muted-foreground hover:text-primary transition-colors">Use Cases</Link></li>
              <li>
                <a 
                  href="https://www.signaladvance.com/?page_id=81" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  Patents & IP <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Investors</h4>
            <ul className="space-y-4">
              <li><Link href="/news" className="text-sm text-muted-foreground hover:text-primary transition-colors">News & Updates</Link></li>
              <li>
                <a 
                  href="https://www.signaladvance.com/?page_id=81" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  SEC Filings <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a 
                  href="https://www.otcmarkets.com/stock/SIGL/overview" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  Stock Information <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Investor Relations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/team" className="text-sm text-muted-foreground hover:text-primary transition-colors">Leadership</Link></li>
              <li>
                <a 
                  href="https://www.signaladvance.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  Signal Advance Inc. <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Analog Guard®. A Signal Advance Inc. Company (OTC: SIGL). All rights reserved.
          </p>
          <div className="flex gap-8">
            <a 
              href="https://www.signaladvance.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-white transition-colors"
            >
              Parent Company
            </a>
            <a 
              href="mailto:IR@signaladvance.com" 
              className="text-xs text-muted-foreground hover:text-white transition-colors"
            >
              IR@signaladvance.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
