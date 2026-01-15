import { Layout } from "@/components/layout/Layout";
import { User, Shield, Briefcase, Award } from "lucide-react";

export default function Team() {
  const leadership = [
    {
      name: "Dr. Chris M. Hymel, Ph.D.",
      role: "President, CEO, Treasurer",
      image: "https://www.signaladvance.com/wp-content/uploads/2015/12/Head-Shot-Hymel_Zoom-in-1.jpg",
      bio: "Founder of Signal Advance (since 1992) with a Ph.D. in Biomedical Sciences and degrees in Electrical Engineering from Texas A&M. Developed the proprietary Signal Advance technology. 2012 Innovator of the Year and 2015 Inventor of the Year.",
      tags: ["Founder", "Ph.D.", "Inventor"]
    },
    {
      name: "Ron A. Stubbers, B.S., MBA",
      role: "Vice President, Director",
      image: "https://www.signaladvance.com/wp-content/uploads/2015/12/R-Stubbers-2.jpg",
      bio: "Expert in engineering and production management for early-stage technology companies. Specializes in global client fulfillment, quality control, and regulatory compliance. Holds multiple patents.",
      tags: ["Engineering", "Operations", "MBA"]
    },
    {
      name: "Richard Seltzer, J.D., LL.M.",
      role: "Secretary, Director",
      image: "https://www.signaladvance.com/wp-content/uploads/2015/12/dick_Seltzer-final.jpg",
      bio: "Licensed attorney and approved mediator with over 30 years of experience in corporate and tax law, M&A, and business litigation. Serves on multiple corporate boards.",
      tags: ["Legal", "Strategy", "Governance"]
    },
    {
      name: "Steven M. Kurzet",
      role: "Business Development",
      // No image found on site, keeping placeholder style or removing if desired.
      // The prompt said "get images... as that is the parent company".
      // I'll leave him but use a generic fallback if I don't have a URL, or maybe remove him if he's not on the main page I found.
      // He was in the previous spec but not on the page I just fetched (unless he is further down or I missed him).
      // The fetch showed: Hymel, Stubbers, Seltzer, Gary Bucek, Herbert Joe, Hue-Teh Shih, Michael Watson, Malcolm Skolnick, Jonathan Ring.
      // Steven Kurzet was not in the fetched text. I will replace him with Malcolm Skolnick or just keep the main 3 for now, or add the others.
      // Let's stick to the main 3 executives found with images for the "Leadership" section to ensure high quality.
      image: null, 
      bio: "Over 25 years of early-stage business development experience at the C-level. 15+ years in investment banking and structured finance.",
      tags: ["Finance", "Strategy"]
    }
  ];

  // Filter out Steven if he has no image, or keep him with placeholder?
  // I will replace Steven with Malcolm Skolnick who is listed as Secretary/Director in search results (though Seltzer is also listed).
  // Actually, let's just use the 3 images I found + Dr. Skolnick if I can find an image?
  // The fetch didn't show an image for Skolnick clearly linked in the text snippet (it showed Seltzer's).
  // I'll stick to the 3 with images for the primary visual impact.

  const visibleLeadership = leadership.slice(0, 3);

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
