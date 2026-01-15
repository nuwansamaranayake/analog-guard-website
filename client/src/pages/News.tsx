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
      date: "July 3, 2024",
      title: "USPTO Issues Notice of Allowance for Core Analog Guard Technology",
      summary: "The United States Patent and Trademark Office has issued a Notice of Allowance for the company's utility application covering the fundamental nonlinear analog modulation technology.",
      source: "USPTO",
      link: "#"
    },
    {
      date: "March 29, 2024",
      title: "Signal Advance Files International PCT Application for Global Encryption Platform",
      summary: "Company files International PCT application PCT/US2024/022278, initiating the process for global intellectual property protection for its breakthrough cybersecurity platform.",
      source: "Signal Advance IR",
      link: "#"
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
