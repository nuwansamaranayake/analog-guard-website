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

        {/* 4 Pillars Grid */}
        <div className="container px-6 mb-24">
          <h2 className="text-3xl font-bold text-white text-center mb-16">The Analog Guard Architecture</h2>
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
                Unlike digital encryption which uses discrete math (0s and 1s), we use continuous analog modulation. There are no "bits" to crack, removing the mathematical structure that quantum computers exploit.
              </p>
            </div>

             <div className="bg-card border border-white/10 p-8 rounded-2xl hover:border-primary/50 transition-colors">
               <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">3. Hardware-Level Security</h3>
              <p className="text-muted-foreground">
                Encryption happens at the physical layer (Layer 1), below the operating system. Even if the OS is compromised, the data stream remains physically unreadable.
              </p>
            </div>

             <div className="bg-card border border-white/10 p-8 rounded-2xl hover:border-primary/50 transition-colors">
               <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">4. Zero Latency Overhead</h3>
              <p className="text-muted-foreground">
                Because our technology actually <em>advances</em> the signal, the encryption process adds effectively zero latency—critical for high-frequency trading and military comms.
              </p>
            </div>
          </div>
        </div>

        {/* Validation */}
        <div className="container px-6">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-card to-background border border-white/10 rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-8">Validated AI Resistance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="p-6 bg-white/5 rounded-xl">
                <p className="text-4xl font-bold text-accent mb-2">50%</p>
                <p className="text-sm text-muted-foreground">AI Prediction Accuracy</p>
                <p className="text-xs text-muted-foreground mt-2">(Equivalent to random guessing)</p>
              </div>
              <div className="p-6 bg-white/5 rounded-xl">
                <p className="text-4xl font-bold text-accent mb-2">0</p>
                <p className="text-sm text-muted-foreground">Successful Decryptions</p>
                <p className="text-xs text-muted-foreground mt-2">In controlled attack simulations</p>
              </div>
              <div className="p-6 bg-white/5 rounded-xl">
                <p className="text-4xl font-bold text-accent mb-2">100%</p>
                <p className="text-sm text-muted-foreground">Data Integrity</p>
                <p className="text-xs text-muted-foreground mt-2">Post-decryption fidelity</p>
              </div>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              "We tested Analog Guard against advanced Convolutional Neural Networks (CNNs). The AI could not find any pattern to exploit, performing no better than a coin flip."
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
