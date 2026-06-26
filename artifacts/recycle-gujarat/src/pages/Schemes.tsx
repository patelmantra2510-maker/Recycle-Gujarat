import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, FileText, Factory, Sprout, Landmark, Zap, Settings, Globe, Shield } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

export default function Schemes() {
  const schemes = [
    {
      title: "National Critical Mineral Recycling Incentive",
      fund: "₹1,500 crore",
      features: ["20% Capex subsidy", "Up to ₹25 crore per startup", "Focus: Lithium, cobalt, nickel"],
      agency: "Union Cabinet",
      icon: <Zap className="w-6 h-6 text-accent" />
    },
    {
      title: "MSME Circular Economy Scheme",
      fund: "25% Capital Subsidy",
      features: ["Max ₹12.5 lakh for ₹50 lakh projects", "Needs Udyam registration", "For machinery & tech"],
      agency: "Ministry of MSME",
      icon: <Briefcase className="w-6 h-6 text-accent" />
    },
    {
      title: "Extended Producer Responsibility (EPR)",
      fund: "Recurring Revenue",
      features: ["70% rigid plastic recycling target", "QR code traceability", "Active from April 1, 2026"],
      agency: "CPCB",
      icon: <Globe className="w-6 h-6 text-accent" />
    },
    {
      title: "GIDC Land Allotment (Gujarat)",
      fund: "Concessional Rates",
      features: ["239 industrial estates available", "Subsidized rates for recycling", "Gujarat Industrial Policy 2020"],
      agency: "GIDC",
      icon: <Factory className="w-6 h-6 text-accent" />
    },
    {
      title: "Startup Gujarat Scheme",
      fund: "₹30 lakh grant",
      features: ["₹20,000/month sustenance (1 year)", "100% stamp duty reimbursement", "9% interest subsidy"],
      agency: "Govt of Gujarat",
      icon: <Sprout className="w-6 h-6 text-accent" />
    },
    {
      title: "Swachh Bharat Mission 2.0",
      fund: "₹15,000 crore",
      features: ["Mandatory 3-bin segregation", "Waste-to-energy mandates", "Urban infrastructure focus"],
      agency: "MoHUA",
      icon: <Landmark className="w-6 h-6 text-accent" />
    },
    {
      title: "Nirmal Gujarat 2.0",
      fund: "₹75 crore allocated",
      features: ["273 lakh MT legacy waste processed", "902 acres reclaimed", "Target: 100% remediation"],
      agency: "Gujarat Urban Dev",
      icon: <Award className="w-6 h-6 text-accent" />
    },
    {
      title: "Solid Waste Management Bill 2025",
      fund: "Statutory Law",
      features: ["Introduced Rajya Sabha Dec 2025", "Unified waste statute", "Mandatory for municipalities"],
      agency: "Parliament",
      icon: <FileText className="w-6 h-6 text-accent" />
    },
    {
      title: "Waste to Wealth Mission",
      fund: "R&D Grants",
      features: ["Technology-driven resource recovery", "Smart Cities integration", "Invest India partnership"],
      agency: "PM-STIAC",
      icon: <Settings className="w-6 h-6 text-accent" />
    },
    {
      title: "Plastic Park Scheme",
      fund: "Shared Infrastructure",
      features: ["Plots at 30-50% below standard", "Shared ETP & testing labs", "Tamot MP, Tinsukia Assam"],
      agency: "Min of Chemicals",
      icon: <Shield className="w-6 h-6 text-accent" />
    }
  ];

  return (
    <div className="bg-primary min-h-screen pt-24 pb-20">
      
      {/* Hero Section */}
      <div className="container mx-auto px-4 md:px-8 mt-10 mb-16">
        <FadeIn>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
              The Most Subsidised Sector of <span className="text-lime-400">2025-26</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Gujarat and India's government has recognized waste recycling as a critical pillar of economic growth. Here are the grants, subsidies, and schemes available to you.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Gujarat Highlight Banner */}
      <FadeIn delay={0.2}>
        <div className="bg-accent w-full py-8 mb-16 border-y border-white/20">
          <div className="container mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
              <Award className="w-16 h-16 text-white shrink-0" />
              <div>
                <h3 className="text-2xl font-bold text-white font-heading mb-2">Gujarat Leads India</h3>
                <p className="text-white/90 text-lg">
                  Ahmedabad ranked <strong className="text-primary font-black">#1 cleanest city</strong>, Surat #2 in Swachh Survekshan 2024-25. Gujarat processed 273 lakh MT of legacy waste — more than any other major state.
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Schemes Grid */}
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {schemes.map((scheme, index) => (
            <FadeIn key={index} delay={index * 0.05}>
              <div className="bg-white rounded-2xl p-6 md:p-8 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group shadow-xl h-full flex flex-col">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-accent scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
                
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-primary/5 p-4 rounded-xl">
                    {scheme.icon}
                  </div>
                  <span className="inline-block bg-primary/10 text-primary font-bold px-3 py-1 rounded-full text-xs tracking-wider uppercase">
                    {scheme.agency}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold font-heading text-foreground mb-3">{scheme.title}</h3>
                
                <div className="mb-6">
                  <span className="text-3xl font-black text-accent">{scheme.fund}</span>
                </div>

                <div className="mt-auto space-y-3 border-t border-border pt-6">
                  {scheme.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-lime-500 mt-2 shrink-0"></div>
                      <span className="text-foreground/80 text-sm md:text-base font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className="mt-8 w-full py-3 bg-primary/5 text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-colors">
                  View Details
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
