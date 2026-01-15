import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Newspaper, Calendar, ExternalLink, ArrowUpRight, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function News() {
  const news = [
    {
      date: "December 10, 2025",
      title: "Signal Advance Converts Rare 3-Month U.S. Patent Victory into Rapidly Expanding Global IP Portfolio",
      summary: "Following a fast-track 'Track One' patent allowance, Signal Advance has filed continuation patents and expanded national-phase filings in China, Germany, and India to protect Analog Guard globally.",
      source: "Accesswire",
      link: "#"
    },
    {
      date: "October 20, 2025",
      title: "Signal Advance Announces Simulation Results Validating Analog Guard's Randomness and Scalability",
      summary: "New simulation data confirms that Analog Guard's physics-based encryption provides true randomness and scalability, key metrics for resisting AI-driven decryption attempts.",
      source: "GlobeNewswire",
      link: "#"
    },
    {
      date: "February 06, 2025",
      title: "Continuation Patent Application Published (US 2025/0047485)",
      summary: "Signal Advance announced the publication of its Continuation Patent Application US 2025/0047485, further strengthening the intellectual property moat around its core analog encryption technology.",
      source: "Signal Advance News",
      link: "https://www.signaladvance.com/wp-content/uploads/2021/03/Signal%20Advance%20YE%202020%20Financials%20-%2031MAR21.pdf"
    },
    {
      date: "October 22, 2024",
      title: "US Patent Issued: Signal Protection and Retrieval by Non-Linear Analog Modulation",
      summary: "The US Patent Office has officially issued US Patent 12/126,170 for 'Signal Protection and Retrieval by Non-Linear Analog Modulation', the foundational technology behind Analog Guard.",
      source: "Signal Advance News",
      link: "https://www.signaladvance.com/wp-content/uploads/2021/03/Signal%20Advance%20YE%202020%20Financials%20-%2031MAR21.pdf"
    },
    {
      date: "July 03, 2024",
      title: "USPTO Issues Notice of Allowance for Core Analog Guard Technology",
      summary: "The United States Patent and Trademark Office has issued a Notice of Allowance for the company's utility application (18/621,838), marking a critical milestone in securing proprietary rights.",
      source: "USPTO",
      link: "https://www.signaladvance.com/wp-content/uploads/2021/03/Signal%20Advance%20YE%202020%20Financials%20-%2031MAR21.pdf"
    },
    {
      date: "March 29, 2024",
      title: "Signal Advance Files Utility and International PCT Applications",
      summary: "Company files U.S. Utility Application (18/621,838) and International PCT Application (PCT/US2024/022278), initiating the process for global intellectual property protection.",
      source: "Signal Advance IR",
      link: "https://www.signaladvance.com/wp-content/uploads/2021/03/Signal%20Advance%20YE%202020%20Financials%20-%2031MAR21.pdf"
    },
    {
      date: "March 09, 2021",
      title: "Signal Advance Announces Development of Analog Guard Encryption",
      summary: "Signal Advance takes the first major steps toward developing Analog Guard, an encryption technology expected to virtually eliminate remote hacking by exploiting proprietary temporal shift technology.",
      source: "Accesswire",
      link: "https://www.signaladvance.com/wp-content/uploads/2021/03/Cybersecurity%20Press%20Release%2009MAR21.pdf"
    }
  ];

  return (
    <Layout>
      <div className="pt-20 pb-32">
        <div className="container px-6">
          <div className="max-w-4xl mx-auto mb-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">News & Media</h1>
                <p className="text-xl text-muted-foreground">
                  Latest updates on Analog Guard's commercialization, patent wins, and technical milestones.
                </p>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-sm font-mono text-muted-foreground mb-1">Stock Ticker</span>
                <div className="flex items-center gap-2 bg-card border border-white/10 px-4 py-2 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-accent" />
                  <span className="text-xl font-bold text-white">OTC: SIGL</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {news.map((item, i) => (
                <Card key={i} className="bg-card border-white/10 hover:border-primary/30 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row gap-6 justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{item.date}</span>
                          <span className="w-1 h-1 rounded-full bg-white/20" />
                          <span className="text-primary font-medium">{item.source}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                          <a href={item.link} className="focus:outline-none">
                            <span className="absolute inset-0" aria-hidden="true" />
                            {item.title}
                          </a>
                        </h3>
                        <p className="text-muted-foreground leading-relaxed max-w-2xl">
                          {item.summary}
                        </p>
                      </div>
                      <div className="shrink-0 flex items-start">
                        <Button variant="ghost" size="icon" className="text-muted-foreground group-hover:text-primary transition-colors">
                          <ArrowUpRight className="w-6 h-6" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-16 p-8 rounded-2xl bg-primary/5 border border-primary/10 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Investor Relations</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                For detailed financial reports, SEC filings, and shareholder information, please visit the official Signal Advance Investor Relations portal.
              </p>
              <div className="flex justify-center gap-4">
                <a href="https://www.signaladvance.com/?page_id=81" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-primary/30 text-white hover:bg-primary/10">
                    Visit Investor Portal <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </a>
                <Link href="/contact">
                  <Button>Contact IR Team</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
