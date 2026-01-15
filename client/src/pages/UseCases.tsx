import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Building2, Landmark, ShieldCheck, TowerControl } from "lucide-react";
import { Link } from "wouter";

export default function UseCases() {
  const cases = [
    {
      title: "Enterprise",
      icon: Building2,
      description: "Secure intellectual property and customer data against future decryption.",
      details: ["Trade Secret Protection", "Customer PII Security", "Internal Communications"],
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "Government & Defense",
      icon: ShieldCheck,
      description: "NIST-compliant, clearance-level security for defense and intelligence.",
      details: ["Classified Comms", "Field Operations", "Diplomatic Channels"],
      gradient: "from-emerald-500/20 to-teal-500/20"
    },
    {
      title: "Financial Services",
      icon: Landmark,
      description: "Protect high-value transactions and ledger integrity from quantum threats.",
      details: ["HFT Protection", "Blockchain Security", "Inter-bank Settlements"],
      gradient: "from-amber-500/20 to-orange-500/20"
    },
    {
      title: "Critical Infrastructure",
      icon: TowerControl,
      description: "Secure SCADA systems and power grids from state-level cyber attacks.",
      details: ["Power Grid Security", "Water Treatment", "Transportation Systems"],
      gradient: "from-red-500/20 to-pink-500/20"
    }
  ];

  return (
    <Layout>
      <div className="pt-20 pb-32">
        <div className="container px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Use Cases</h1>
            <p className="text-xl text-muted-foreground">
              Analog Guard delivers industry-specific protection for the world's most critical sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cases.map((item, i) => (
              <div key={i} className="bg-card border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all group">
                <div className={`h-48 bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                  <item.icon className="w-24 h-24 text-white/20 group-hover:text-white/40 transition-colors" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-muted-foreground mb-6 text-lg">{item.description}</p>
                  <div className="space-y-2 mb-8">
                    {item.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {detail}
                      </div>
                    ))}
                  </div>
                  <Link href="/contact">
                    <Button className="w-full bg-secondary hover:bg-secondary/80 text-white">
                      Explore Solution
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
