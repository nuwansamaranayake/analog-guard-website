import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Shield, Lock, Server, Cpu, Cloud, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Solutions() {
  return (
    <Layout>
      <div className="pt-20 pb-32">
        <div className="container px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Solutions</h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive quantum-immune security solutions for every layer of your infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Cpu className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Hardware Integration</h3>
              <p className="text-muted-foreground mb-6">
                Direct integration with existing fiber optic and copper infrastructure without replacing current cabling.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-8">
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Plug-and-play modules</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Zero latency overhead</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Low power consumption</li>
              </ul>
              <Link href="/contact">
                <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 text-white">Learn More</Button>
              </Link>
            </div>

            <div className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Cloud className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Cloud Security</h3>
              <p className="text-muted-foreground mb-6">
                Protect data in transit between data centers and cloud instances with physics-based encryption.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-8">
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> AWS/Azure compatible</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Scalable architecture</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> API-first design</li>
              </ul>
              <Link href="/contact">
                <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 text-white">Learn More</Button>
              </Link>
            </div>

            <div className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Server className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Enterprise Software</h3>
              <p className="text-muted-foreground mb-6">
                Management suites for enterprise-wide deployment and monitoring of Analog Guard security.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-8">
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Centralized dashboard</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Compliance reporting</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Threat analytics</li>
              </ul>
              <Link href="/contact">
                <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 text-white">Learn More</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
