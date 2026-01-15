import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Shield, Lock, Server, Cpu, Cloud, Zap, Wallet, Radio, Building2 } from "lucide-react";
import { Link } from "wouter";

export default function Solutions() {
  return (
    <Layout>
      <div className="pt-20 pb-32">
        <div className="container px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Solutions</h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive quantum-immune security solutions addressing the root vulnerability shared across digital encryption and blockchain infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Blockchain Security</h3>
              <p className="text-muted-foreground mb-6">
                Protect cryptocurrency wallets, digital signatures, and node communication against quantum and AI attacks at the physical layer.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-8">
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Wallet & key protection</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Oracle data security</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Immune to Shor's algorithm</li>
              </ul>
              <Link href="/contact">
                <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 text-white">Learn More</Button>
              </Link>
            </div>

            <div className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Radio className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">IoT & Sensor Networks</h3>
              <p className="text-muted-foreground mb-6">
                Cybersecurity for industrial control systems, connected devices, wearables, and implanted medical devices.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-8">
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Connected cars</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Smart grid protection</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Medical device security</li>
              </ul>
              <Link href="/contact">
                <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 text-white">Learn More</Button>
              </Link>
            </div>

            <div className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Defense & Government</h3>
              <p className="text-muted-foreground mb-6">
                Military-grade protection for classified communications, satellite systems, and critical national infrastructure.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-8">
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Satellite communications</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Weapons systems</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Federal agency comms</li>
              </ul>
              <Link href="/contact">
                <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 text-white">Learn More</Button>
              </Link>
            </div>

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
              <h3 className="text-2xl font-bold text-white mb-3">Cloud & Data Centers</h3>
              <p className="text-muted-foreground mb-6">
                Protect data in transit between data centers and cloud instances with physics-based encryption.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-8">
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> AWS/Azure compatible</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Scalable architecture</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Side-channel protection</li>
              </ul>
              <Link href="/contact">
                <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 text-white">Learn More</Button>
              </Link>
            </div>

            <div className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Server className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Financial Services</h3>
              <p className="text-muted-foreground mb-6">
                Quantum-resistant protection for high-frequency trading, banking communications, and financial data.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-8">
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Trading floor security</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Transaction protection</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Regulatory compliance</li>
              </ul>
              <Link href="/contact">
                <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 text-white">Learn More</Button>
              </Link>
            </div>
          </div>

          <div className="mt-16 p-8 rounded-2xl bg-primary/5 border border-primary/10 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Addressing a $10.5 Trillion Problem</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Cybercrime is projected to cost over $10.5 trillion globally by 2025—more profitable than the global trade of all major illegal drugs combined. Analog Guard provides the architecture-level shift needed to secure digital systems where current methods will fail.
            </p>
            <Link href="/contact">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Partner with Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
