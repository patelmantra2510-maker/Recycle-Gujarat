import React from 'react';
import { Link } from 'wouter';
import { Award, Briefcase, Leaf, Sparkles, MapPin, Factory } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

export default function Stories() {
  const stories = [
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      title: "Ahmedabad #1",
      desc: "India's cleanest city, Swachh Survekshan 2024-25",
      stat: "Ranked 1st",
      tag: "Municipal",
      color: "from-primary to-accent"
    },
    {
      icon: <Factory className="w-8 h-8 text-blue-500" />,
      title: "Surat 100%",
      desc: "Achieved 100% municipal solid waste processing",
      stat: "Zero Landfill",
      tag: "Infrastructure",
      color: "from-blue-600 to-blue-400"
    },
    {
      icon: <MapPin className="w-8 h-8 text-lime-500" />,
      title: "Gujarat 902 Acres",
      desc: "Reclaimed from legacy waste under Nirmal Gujarat 2.0",
      stat: "273 Lakh MT Processed",
      tag: "Remediation",
      color: "from-lime-600 to-lime-400"
    },
    {
      icon: <Briefcase className="w-8 h-8 text-orange-500" />,
      title: "Scrapji",
      desc: "Connecting households directly to recyclers via app.",
      stat: "₹11L First Year Rev",
      tag: "Startup",
      color: "from-orange-600 to-orange-400"
    },
    {
      icon: <Leaf className="w-8 h-8 text-green-500" />,
      title: "Phool.co",
      desc: "Diverts temple flowers from rivers into incense.",
      stat: "800M MT Diverted",
      tag: "Social Enterprise",
      color: "from-green-600 to-green-400"
    },
    {
      icon: <Sparkles className="w-8 h-8 text-purple-500" />,
      title: "Recykal",
      desc: "AI waste platform digitizing the informal sector.",
      stat: "Nationwide Scale",
      tag: "Tech Platform",
      color: "from-purple-600 to-purple-400"
    }
  ];

  return (
    <div className="bg-background min-h-screen pt-24 pb-0 flex flex-col">
      <div className="container mx-auto px-4 md:px-8 mt-10 mb-16 flex-1">
        
        <FadeIn>
          <div className="max-w-3xl mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6">
              Proof That <span className="text-gradient">Recycling Works</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From municipalities clearing decades of legacy waste to startups building million-dollar businesses out of scrap — these stories show what's possible when intention meets action.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {stories.map((story, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-white rounded-3xl p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col group relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${story.color} opacity-5 rounded-bl-[100px] transition-transform duration-500 group-hover:scale-150`}></div>
                
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div className="bg-gray-50 p-4 rounded-2xl border border-border">
                    {story.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {story.tag}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold font-heading mb-3 relative z-10">{story.title}</h3>
                <p className="text-muted-foreground mb-8 flex-1 relative z-10">{story.desc}</p>
                
                <div className="pt-6 border-t border-border mt-auto relative z-10">
                  <p className="font-black text-lg text-foreground">{story.stat}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Student Callout Section */}
      <div className="bg-accent py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-30"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/20 blur-[100px] rounded-full mix-blend-overlay"></div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <FadeIn>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                Are you a student in Gujarat?
              </h2>
              <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-3xl mx-auto">
                The government offers ₹30 lakh grants, ₹20,000/month allowance, and subsidised land to start your own recycling venture. The money is there. The only thing missing is you.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/tools" className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors shadow-lg">
                  Check My Eligibility →
                </Link>
                <Link href="/start-business" className="w-full sm:w-auto bg-white/10 text-white border-2 border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-accent transition-all backdrop-blur-sm">
                  Read the Startup Guide →
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
