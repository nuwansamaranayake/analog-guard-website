import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Cpu, Lock, Zap, CheckCircle2, Server, Globe, FileText, Activity, TrendingUp, Scale, Award } from "lucide-react";
import { Link } from "wouter";

// Import generated assets
import heroBg from "@assets/generated_images/futuristic_quantum_shield_protecting_a_digital_city.png";
import defenseBg from "@assets/generated_images/military_defense_technology_concept.png";
import techBg from "@assets/generated_images/abstract_physics_signal_encryption_concept.png";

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
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/60 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,170,0.1)_0%,transparent_70%)]" />
        </div>

        <div className="container relative z-10 px-6 pt-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                  <ShieldCheck className="w-4 h-4" /> Patent Protected
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
                  <TrendingUp className="w-4 h-4" /> OTC: SIGL
                </span>
              </div>
              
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
              className="mt-20 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-80"
            >
              <div className="flex flex-col items-center gap-2">
                <Award className="w-8 h-8 text-accent" />
                <span className="text-sm font-medium text-white">Approved US Patent</span>
                <span className="text-xs text-muted-foreground">+4 Continuations</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Globe className="w-8 h-8 text-accent" />
                <span className="text-sm font-medium text-white">Global IP Protection</span>
                <span className="text-xs text-muted-foreground">International Patents</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Cpu className="w-8 h-8 text-accent" />
                <span className="text-sm font-medium text-white">AI Resistant</span>
                <span className="text-xs text-muted-foreground">Physics-Based</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Scale className="w-8 h-8 text-accent" />
                <span className="text-sm font-medium text-white">Defense Grade</span>
                <span className="text-xs text-muted-foreground">Military Ready</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strategic Value Section */}
      <section className="py-24 bg-card/30 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-1" />
        <div className="container px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-mono text-sm tracking-wider uppercase mb-2 block">Strategic Investment Highlights</span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Redefining Cybersecurity <br/>
                <span className="text-accent">For the Quantum Era</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                As part of Signal Advance Inc. (OTC: SIGL), Analog Guard, Inc. is uniquely positioned to solve the $10.5T global cybercrime problem. Our proprietary PLTNM technology shifts the paradigm from mathematical complexity to physical signal modulation—protecting blockchain, encryption, and critical infrastructure where current methods will fail.
              </p>
              
              <div className="space-y-6">
                <div className="bg-background/50 border border-white/10 p-6 rounded-xl hover:border-primary/50 transition-colors">
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> Patent Dominance
                  </h3>
                  <p className="text-muted-foreground">
                    Secured "Track One" US Patent 12,126,720 in record time. Filed international PCT application, continuation patents, and CIP applications. Global patents in China, Mexico, Europe (France, Germany, UK, Italy, Spain, Ireland, Switzerland), and India.
                  </p>
                </div>
                
                <div className="bg-background/50 border border-white/10 p-6 rounded-xl hover:border-primary/50 transition-colors">
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> Federal Engagement
                  </h3>
                  <p className="text-muted-foreground">
                    Private meetings with Congressmen Pete Sessions (TX) and Don Bacon (NE) on defense applications. NSF proposal submitted for non-dilutive seed funding. Analog Guard, Inc. subsidiary formed January 2026 to enable strategic investment.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-30 animate-pulse" />
              <img 
                src={defenseBg} 
                alt="Strategic Defense Technology" 
                className="relative rounded-2xl border border-white/10 shadow-2xl w-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur-md p-6 rounded-xl border border-white/10">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-widest mb-1">Market Opportunity</p>
                    <p className="text-2xl font-bold text-white">$562B</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Cybersecurity Market</p>
                    <p className="text-sm text-primary font-medium">Forecast by 2032</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution / Differentiators */}
      <section className="py-24 relative overflow-hidden">
        <div className="container px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Security Through Physics,<br/> Not Mathematics</h2>
            <p className="text-muted-foreground text-lg">
              We don't just make the math harder. We change the medium entirely. Validated at 50% success rate against AI attacks—statistically identical to random chance.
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
              <img src={techBg} alt="Enterprise" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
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
