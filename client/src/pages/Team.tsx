import { Layout } from "@/components/layout/Layout";
import { User, Shield, Briefcase, Award } from "lucide-react";

export default function Team() {
  const leadership = [
    {
      name: "Dr. Chris M. Hymel, Ph.D.",
      role: "President, CEO, Treasurer",
      image: "https://www.signaladvance.com/wp-content/uploads/2015/12/Head-Shot-Hymel_Zoom-in-1.jpg",
      bio: "Founder of Signal Advance (since 1992). B.S./M.E. in Electrical Engineering from Texas A&M, Ph.D. in Biomedical Sciences. Experienced entrepreneur, engineering/scientific consultant, and technical manager. Author of scientific publications and holder of multiple patents including company's core IP. Named 2012 Innovator of the Year (Oklahoma Bar Association) and 2015 Inventor of the Year (State Bar of Texas IP Section).",
      tags: ["Founder", "Ph.D.", "Inventor"]
    },
    {
      name: "Ron A. Stubbers, B.S., MBA",
      role: "Vice President, COO, Director",
      image: "https://www.signaladvance.com/wp-content/uploads/2015/12/R-Stubbers-2.jpg",
      bio: "Held engineering and production management positions in startups and early-stage companies. Experienced in product development, production, worldwide client fulfillment, quality control, and regulatory requirements. Holds multiple patents and an MBA with a bachelor's degree in Electrical Engineering.",
      tags: ["Engineering", "Operations", "MBA"]
    },
    {
      name: "Richard Seltzer, J.D., LL.M.",
      role: "Secretary, Director",
      image: "https://www.signaladvance.com/wp-content/uploads/2015/12/dick_Seltzer-final.jpg",
      bio: "Licensed attorney and approved mediator in the State of Texas. LL.M. in Taxation. Experienced in corporate and tax law, mergers and acquisitions, contract/license negotiations, and business litigation. Lectures on general business law matters as an invited speaker.",
      tags: ["Legal", "Strategy", "Governance"]
    }
  ];

  const visibleLeadership = leadership;

  return (
    <Layout>
      <div className="pt-20 pb-32">
        <div className="container px-6">
          <div className="max-w-3xl mx-auto text-center mb-24">
            <h1 className="text-5xl font-bold text-white mb-6">Our Leadership</h1>
            <p className="text-xl text-muted-foreground">
              A team of researchers, engineers, and strategists dedicated to solving the quantum threat through physics-based innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {visibleLeadership.map((person, i) => (
              <div key={i} className="bg-card border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300 group">
                <div className="h-80 bg-gradient-to-b from-primary-900 to-card flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,212,170,0.1)_0%,transparent_70%)]" />
                  {person.image ? (
                    <img 
                      src={person.image} 
                      alt={person.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:scale-105 transition-transform duration-500 z-10">
                      <User className="w-16 h-16 text-primary/80" />
                    </div>
                  )}
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {person.tags.map(tag => (
                      <span key={tag} className="text-xs font-mono px-2 py-1 rounded bg-white/5 text-muted-foreground border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{person.name}</h3>
                  <p className="text-primary font-medium mb-6">{person.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {person.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-32 max-w-4xl mx-auto bg-card border border-white/10 rounded-3xl p-12 text-center relative overflow-hidden">
             <div className="absolute inset-0 bg-primary/5 -skew-x-12 transform origin-bottom-right" />
             <div className="relative z-10">
               <Shield className="w-12 h-12 text-primary mx-auto mb-6" />
               <h2 className="text-3xl font-bold text-white mb-4">Backed by Signal Advance Inc.</h2>
               <p className="text-muted-foreground mb-8">
                 Analog Guard® is a product of Signal Advance Inc. (OTC: SIGL), a technology R&D company developing proprietary analog signal detection and encryption technologies since 1992.
               </p>
               <div className="flex justify-center gap-8 text-sm text-muted-foreground font-mono">
                 <div className="flex items-center gap-2">
                   <Award className="w-4 h-4 text-accent" /> Innovator of the Year
                 </div>
                 <div className="flex items-center gap-2">
                   <Briefcase className="w-4 h-4 text-accent" /> 30+ Years R&D
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
