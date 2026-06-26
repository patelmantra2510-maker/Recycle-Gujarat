import React from 'react';
import { Link } from 'wouter';
import { Leaf, Award, TrendingUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F6E56] text-white pt-16 pb-8 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 relative">
                <svg viewBox="0 0 100 100" className="w-full h-full fill-none">
                  <path d="M50 10 L85 70 L15 70 Z" stroke="#1D9E75" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight">RecycleGujarat</span>
            </div>
            <p className="text-white/80 font-medium text-lg mb-2">Turn Waste Into Wealth.</p>
            <p className="text-white/60 text-sm leading-relaxed">
              A social impact project designed to accelerate circular economy adoption and cleaner practices across Gujarat.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white/90">Quick Links</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/waste-guide" className="hover:text-accent transition-colors">Waste Guide</Link></li>
              <li><Link href="/schemes" className="hover:text-accent transition-colors">Government Schemes</Link></li>
              <li><Link href="/map" className="hover:text-accent transition-colors">Gujarat Map</Link></li>
              <li><Link href="/start-business" className="hover:text-accent transition-colors">Start a Business</Link></li>
              <li><Link href="/tools" className="hover:text-accent transition-colors">Interactive Tools</Link></li>
              <li><Link href="/stories" className="hover:text-accent transition-colors">Success Stories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white/90">Government Portals</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="https://gidc.gujarat.gov.in" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">GIDC Gujarat</a></li>
              <li><a href="https://startup.gujarat.gov.in" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Startup Gujarat</a></li>
              <li><a href="https://swachhsurvekshan.gov.in" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Swachh Survekshan</a></li>
              <li><a href="https://cpcb.nic.in" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">CPCB Portal</a></li>
              <li><a href="https://investindia.gov.in" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Invest India</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white/90">Key Facts</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Award className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-white/80">Ahmedabad ranked India's #1 cleanest city in 2024-25.</span>
              </li>
              <li className="flex items-start gap-3">
                <Leaf className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-white/80">Gujarat processed 273 lakh MT of legacy waste successfully.</span>
              </li>
              <li className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-white/80">Recycling creates 6x more jobs than landfill management.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm text-white/50">
          <p>Built with purpose for a cleaner Gujarat | Data sourced from CPCB, GIDC, MoHUA, Swachh Survekshan 2024-25</p>
          <p className="mt-2">&copy; {new Date().getFullYear()} RecycleGujarat. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
