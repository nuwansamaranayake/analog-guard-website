import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Clock, Zap, Shield, Lock, Activity, CheckCircle2 } from "lucide-react";
import techBg from "@assets/generated_images/abstract_physics_signal_encryption_concept.png";

export default function HowItWorks() {
  return (
    <Layout>
      <div className="pt-20 pb-32">
        {/* Hero */}
        <div className="container px-6 mb-24">
          <div className="max-w-4xl mx-auto text-center">
             <Link href="/">
               <Button variant="ghost" className="mb-8 text-muted-foreground hover:text-primary pl-0">
                 <ArrowLeft className="mr-2 w-4 h-4" /> Back to Home
               </Button>
             </Link>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              The Science of <span className="text-primary">Time & Physics</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              How Signal Advance's patented "Negative Group Delay" technology creates the world's first physics-based encryption platform.
            </p>
          </div>
        </div>

        {/* Core Concept */}
        <div className="bg-card/50 border-y border-white/5 py-24 mb-24">
          <div className="container px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
                  <Zap className="w-4 h-4" /> Core Innovation
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Negative Group Delay (NGD)</h2>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  Conventional electronics can only <em>reduce</em> processing delays. Signal Advance technology does the impossible: it eliminates them entirely by detecting analog signals <strong>earlier in time</strong>.
                </p>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  By exploiting a physics phenomenon called Negative Group Delay, our circuits output a signal that is temporally advanced relative to the input. This "Time Machine" effect allows us to process data <strong>before it technically arrives</strong> in the traditional sense.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-background border border-white/10 p-4 rounded-lg">
                    <span className="block text-2xl font-bold text-white mb-1">0.5s</span>
                    <span className="text-sm text-muted-foreground">Advance per Stage</span>
                  </div>
                  <div className="bg-background border border-white/10 p-4 rounded-lg">
                    <span className="block text-2xl font-bold text-white mb-1">Scalable</span>
                    <span className="text-sm text-muted-foreground">Multi-stage Stacking</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-20" />
                <img 
                  src={techBg} 
                  alt="Temporal Shift Technology" 
                  className="relative rounded-2xl border border-white/10 shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* PLTNM Technology */}
        <div className="container px-6 mb-24">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Lock className="w-4 h-4" /> Proprietary Technology
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">PLTNM: Phase-Linked Temporal Non-Linear Modulation</h2>
            <p className="text-muted-foreground text-lg">
              Our proprietary PLTNM technology integrates multiple analog methodologies to create unparalleled cybersecurity through real-time analog modulation, high-entropy waveforms, and non-linear signal dynamics.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card border border-white/10 p-8 rounded-2xl hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">1. Temporal Shift</h3>
              <p className="text-muted-foreground">
                We apply a precise temporal offset to the analog waveform. Attackers attempting to intercept the data see only noise because they lack the correct temporal key to realign the signal in time.
              </p>
            </div>

            <div className="bg-card border border-white/10 p-8 rounded-2xl hover:border-primary/50 transition-colors">
               <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">2. Non-Linear Modulation</h3>
              <p className="text-muted-foreground">
                Unlike digital encryption which uses discrete math (0s and 1s), we use continuous analog modulation with multiple keys. Continuously shifting analog signals are unpredictable, non-repeatable, and immune to traditional cryptanalysis.
              </p>
            </div>

             <div className="bg-card border border-white/10 p-8 rounded-2xl hover:border-primary/50 transition-colors">
               <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">3. Hardware-Level Security</h3>
              <p className="text-muted-foreground">
                Encryption happens at the physical layer (Layer 1), below the operating system. Even if the OS is compromised, the data stream remains physically unreadable. Protects against side-channel attacks that exploit timing, power use, or electromagnetic leaks.
              </p>
            </div>

             <div className="bg-card border border-white/10 p-8 rounded-2xl hover:border-primary/50 transition-colors">
               <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">4. Multi-Key Architecture</h3>
              <p className="text-muted-foreground">
                Our two-or-more key architecture creates exponential difficulty for AI attacks through increased entropy, nonlinear feedback interactions, and multi-dimensional signal variation—making it one of the most resilient encryption methodologies.
              </p>
            </div>
          </div>
        </div>

        {/* AI Assessment */}
        <div className="container px-6 mb-24">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-card to-background border border-white/10 rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">AI Assessment of Analog Guard</h2>
            <p className="text-muted-foreground mb-8">Independent analysis confirms Analog Guard's resilience against advanced threats</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="p-6 bg-white/5 rounded-xl">
                <p className="text-4xl font-bold text-accent mb-2">50%</p>
                <p className="text-sm text-muted-foreground">AI Prediction Accuracy</p>
                <p className="text-xs text-muted-foreground mt-2">(Equivalent to random guessing)</p>
              </div>
              <div className="p-6 bg-white/5 rounded-xl">
                <p className="text-4xl font-bold text-accent mb-2">Exponential</p>
                <p className="text-sm text-muted-foreground">AI Attack Difficulty</p>
                <p className="text-xs text-muted-foreground mt-2">Due to high entropy & nonlinear dynamics</p>
              </div>
              <div className="p-6 bg-white/5 rounded-xl">
                <p className="text-4xl font-bold text-accent mb-2">Mitigated</p>
                <p className="text-sm text-muted-foreground">Side-Channel Attacks</p>
                <p className="text-xs text-muted-foreground mt-2">Via physical signal modulation</p>
              </div>
            </div>
            <div className="text-left bg-white/5 rounded-xl p-6 space-y-3">
              <p className="text-muted-foreground text-sm"><span className="text-primary font-medium">AI attacks</span> face exponential difficulty due to increased entropy, nonlinear feedback interactions, and multi-dimensional signal variation.</p>
              <p className="text-muted-foreground text-sm"><span className="text-primary font-medium">Quantum decryption</span> is severely hindered by true randomness, unpredictable variation of multiple keys, and complex feedback dynamics.</p>
              <p className="text-muted-foreground text-sm"><span className="text-primary font-medium">Side-channel vulnerabilities</span> are mitigated through physical and signal-based complex modulation techniques.</p>
            </div>
          </div>
        </div>

        {/* Blockchain Protection */}
        <div className="container px-6">
          <div className="max-w-4xl mx-auto border border-primary/20 rounded-3xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Beyond Traditional Encryption</h2>
            <p className="text-muted-foreground text-center mb-8">
              Analog Guard addresses the root vulnerability shared across digital encryption and blockchain
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">For Blockchain</h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Protects wallets and digital signatures</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Secures node communication</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Guards oracle data at the physical layer</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Immune to Shor's algorithm attacks on cryptographic hashing</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">For Traditional Encryption</h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Protects hardware and infrastructure</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Defends against side-channel attacks</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Works even if underlying algorithms are compromised</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> Architecture-level shift for future resilience</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
