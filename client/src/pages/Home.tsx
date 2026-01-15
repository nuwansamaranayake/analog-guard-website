import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Cpu, Lock, Zap, CheckCircle2, Server, Globe, FileText, Activity } from "lucide-react";
import { Link } from "wouter";

// Import generated assets
import heroBg from "@assets/generated_images/abstract_particle_network_in_deep_navy_and_teal.png";
import techBg from "@assets/generated_images/analog_oscillator_waveforms_technical_background.png";
import dataCenterBg from "@assets/generated_images/modern_secure_data_center_interior.png";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Quantum Safe Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,170,0.1)_0%,transparent_70%)]" />
        </div>

        <div className="container relative z-10 px-6 pt-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <ShieldCheck className="w-4 h-4" /> Patent Protected Technology
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
                The First Encryption <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-cyan-400">
                  Immune to Quantum
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Analog Guard® leverages fundamental physics to deliver data protection that cannot be broken by quantum algorithms or AI attacks.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact">
                  <Button size="lg" className="h-14 px-8 text-lg bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(0,212,170,0.4)]">
                    Partner with Us <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/how-it-works">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-primary/30 hover:bg-primary/10 text-white">
                    How It Works
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-20 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-70"
            >
              <div className="flex flex-col items-center gap-2">
                <ShieldCheck className="w-8 h-8 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Patent Protected</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <FileText className="w-8 h-8 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">IEEE Published</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Cpu className="w-8 h-8 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">AI Validated</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Activity className="w-8 h-8 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">33 Years R&D</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className="py-24 bg-card/30 border-y border-white/5">
        <div className="container px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Your Encryption Has an <br/>
                <span className="text-destructive">Expiration Date</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Traditional mathematical encryption is vulnerable to the rapid advancement of quantum computing. The "Store Now, Decrypt Later" threat is real, putting sensitive data at risk today.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                    <Lock className="w-6 h-6 text-destructive" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Quantum Threat</h3>
                    <p className="text-muted-foreground">Shor's algorithm will render RSA and ECC obsolete within the decade.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                    <Zap className="w-6 h-6 text-destructive" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">AI Decryption</h3>
                    <p className="text-muted-foreground">Advanced AI models are finding patterns in pseudo-random number generation.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center">
                <span className="text-4xl font-mono font-bold text-accent mb-2">$7.1B</span>
                <span className="text-sm text-muted-foreground">Federal PQC Investment</span>
              </div>
              <div className="bg-background border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center">
                <span className="text-4xl font-mono font-bold text-accent mb-2">2030</span>
                <span className="text-sm text-muted-foreground">Quantum Risk Timeline</span>
              </div>
              <div className="bg-background border border-white/10 p-6 rounded-2xl col-span-2 flex flex-col items-center text-center">
                <span className="text-5xl font-mono font-bold text-destructive mb-2">72%</span>
                <span className="text-sm text-muted-foreground">Organizations Unprepared for Q-Day</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution / Differentiators */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-left" />
        <div className="container px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Security Through Physics,<br/> Not Mathematics</h2>
            <p className="text-muted-foreground text-lg">
              We don't just make the math harder. We change the medium entirely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "True Quantum Immunity", desc: "Immune to brute force and quantum algorithms because it's not based on prime factorization." },
              { title: "AI Proof", desc: "Validated at 50% success rate against AI attacks—statistically identical to random chance." },
              { title: "No Key Exchange", desc: "Eliminates the most vulnerable point of attack in traditional encryption systems." },
              { title: "Hardware Agnostic", desc: "Integrates seamlessly with existing fiber optic and copper infrastructure." }
            ].map((feature, i) => (
              <div key={i} className="bg-card border border-white/10 p-8 rounded-xl hover:border-primary/50 transition-colors group">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Applications */}
      <section className="py-24 bg-background border-t border-white/5">
        <div className="container px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Securing Critical Infrastructure</h2>
              <p className="text-muted-foreground max-w-xl">
                Analog Guard provides mission-critical security for sectors where data compromise is not an option.
              </p>
            </div>
            <Link href="/use-cases">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
                View All Use Cases
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-2xl aspect-[16/9] border border-white/10">
              <img src={dataCenterBg} alt="Enterprise" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <div className="bg-primary/20 backdrop-blur-md text-primary w-fit px-3 py-1 rounded-full text-xs font-bold uppercase mb-3">Enterprise</div>
                <h3 className="text-2xl font-bold text-white mb-2">Corporate Data Protection</h3>
                <p className="text-white/80 text-sm max-w-md">Secure intellectual property and customer data against future decryption.</p>
              </div>
            </div>
            
             <div className="group relative overflow-hidden rounded-2xl aspect-[16/9] border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-950 to-primary-800" />
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <div className="bg-accent/20 backdrop-blur-md text-accent w-fit px-3 py-1 rounded-full text-xs font-bold uppercase mb-3">Government</div>
                <h3 className="text-2xl font-bold text-white mb-2">Classified Communications</h3>
                <p className="text-white/80 text-sm max-w-md">NIST-compliant, clearance-level security for defense and intelligence.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
           <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-primary-950" />
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,170,0.15)_0%,transparent_60%)]" />
        </div>
        <div className="container relative z-10 px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Invest in the Future of Security</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            We are pioneering physics-based encryption. Connect with our team to explore partnership and investment opportunities.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-16 px-10 text-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_30px_rgba(0,212,170,0.4)]">
              Contact Us
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
