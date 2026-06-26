import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Recycle, Monitor, AlertTriangle, Building2, ArrowRight } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

export default function WasteGuide() {
  const cards = [
    {
      id: 'wet',
      title: 'Wet Waste',
      color: 'bg-green-500',
      shadow: 'shadow-green-500/30',
      icon: <Leaf className="w-12 h-12 text-white" />,
      description: 'Kitchen scraps, food, leaves',
      bin: 'Green Bin',
      action: 'Compost it.',
      details: 'Makes up ~50% of household waste. Can be converted into rich compost in 45-60 days. Never mix with plastics or glass.'
    },
    {
      id: 'dry',
      title: 'Dry Recyclable',
      color: 'bg-blue-500',
      shadow: 'shadow-blue-500/30',
      icon: <Recycle className="w-12 h-12 text-white" />,
      description: 'Paper, plastic, metal, glass',
      bin: 'Blue Bin',
      action: 'Clean & Dry it.',
      details: 'Must be rinsed before binning. Soiled pizza boxes go in wet waste. Covered by Extended Producer Responsibility (EPR) from 2026.'
    },
    {
      id: 'ewaste',
      title: 'E-Waste',
      color: 'bg-yellow-500',
      shadow: 'shadow-yellow-500/30',
      icon: <Monitor className="w-12 h-12 text-white" />,
      description: 'Phones, laptops, batteries',
      bin: 'Yellow Bin / GIDC Centers',
      action: 'Drop off at centers.',
      details: 'India produced 1.75M MT in 2023-24, up 73% in 5 years. Contains critical minerals like lithium, cobalt, and gold.'
    },
    {
      id: 'hazardous',
      title: 'Hazardous',
      color: 'bg-red-500',
      shadow: 'shadow-red-500/30',
      icon: <AlertTriangle className="w-12 h-12 text-white" />,
      description: 'Medicines, chemicals, diapers',
      bin: 'Red Bin',
      action: 'Separate handling.',
      details: 'Must never be mixed with wet or dry waste. Handled by specialized incinerators to prevent soil and groundwater contamination.'
    },
    {
      id: 'construction',
      title: 'C&D Debris',
      color: 'bg-gray-500',
      shadow: 'shadow-gray-500/30',
      icon: <Building2 className="w-12 h-12 text-white" />,
      description: 'Concrete, bricks, wood',
      bin: 'C&D Plants',
      action: 'Call municipality.',
      details: 'India generates 530 million tonnes/year. Can be crushed and recycled into new bricks, tiles, and road base materials.'
    }
  ];

  const facts = [
    "1 tonne of recycled paper saves 17 trees",
    "Recycling creates 6x more jobs",
    "India e-waste rose 73% in 5 years",
    "Only 28% of India's waste is processed",
    "Surat achieves 100% waste processing",
    "Gujarat reclaimed 902 acres through waste remediation",
    "₹1,500 crore government fund for recycling startups",
    "Ahmedabad is India's #1 cleanest city 2024-25"
  ];

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center mb-16 mt-10">
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6">
              The Definitive <span className="text-gradient">Waste Guide</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Master the 3-bin system and understand where every piece of trash belongs. Proper segregation at source is the first step to turning waste into wealth.
            </p>
          </div>
        </FadeIn>

        {/* 3D Flip Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-24">
          {cards.map((card, index) => (
            <FadeIn key={card.id} delay={index * 0.1} className="h-[400px]">
              <div className="w-full h-full [perspective:1000px] group cursor-pointer">
                <div className="w-full h-full relative [transform-style:preserve-3d] transition-all duration-700 group-hover:[transform:rotateY(180deg)]">
                  
                  {/* Front */}
                  <div className={`absolute inset-0 backface-hidden rounded-3xl ${card.color} p-8 flex flex-col items-center justify-center text-center shadow-lg hover:${card.shadow} transition-shadow`}>
                    <div className="mb-6 bg-white/20 p-6 rounded-full backdrop-blur-sm">
                      {card.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white font-heading mb-2">{card.title}</h3>
                    <p className="text-white/80 font-medium">{card.description}</p>
                    <div className="mt-8 text-white/50 text-sm flex items-center gap-2">
                      <span className="animate-bounce">Hover to flip</span>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden [transform:rotateY(180deg)] rounded-3xl bg-white border-2 border-muted p-8 flex flex-col shadow-xl">
                    <div className={`text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2 ${card.color.replace('bg-', 'text-')}`}>
                      <span className={`w-3 h-3 rounded-full ${card.color}`}></span>
                      {card.bin}
                    </div>
                    <h3 className="text-2xl font-bold text-foreground font-heading mb-4">{card.title}</h3>
                    <p className="text-muted-foreground text-sm flex-1 leading-relaxed">{card.details}</p>
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="font-bold text-foreground flex items-center gap-2">
                        <span className="text-accent bg-accent/10 p-1 rounded-full"><ArrowRight className="w-4 h-4" /></span> {card.action}
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="w-full overflow-hidden bg-primary py-6 relative">
        <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-primary to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-primary to-transparent z-10"></div>
        
        <div className="flex w-[200%] animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused]">
          <div className="flex w-1/2 justify-around items-center">
            {facts.map((fact, i) => (
              <div key={i} className="text-white/90 text-lg md:text-xl font-medium px-8 whitespace-nowrap flex items-center gap-6">
                <span>{fact}</span>
                <span className="w-2 h-2 rounded-full bg-accent"></span>
              </div>
            ))}
          </div>
          <div className="flex w-1/2 justify-around items-center">
            {facts.map((fact, i) => (
              <div key={`dup-${i}`} className="text-white/90 text-lg md:text-xl font-medium px-8 whitespace-nowrap flex items-center gap-6">
                <span>{fact}</span>
                <span className="w-2 h-2 rounded-full bg-accent"></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Add this to index.css utilities manually or just inject here
const style = document.createElement('style');
style.textContent = `
  .backface-hidden {
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
`;
document.head.appendChild(style);
