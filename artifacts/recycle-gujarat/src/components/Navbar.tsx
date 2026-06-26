import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Waste Guide', path: '/waste-guide' },
    { name: 'Schemes', path: '/schemes' },
    { name: 'Gujarat Map', path: '/map' },
    { name: 'Start Business', path: '/start-business' },
    { name: 'Tools', path: '/tools' },
    { name: 'Stories', path: '/stories' },
  ];

  const Logo = () => (
    <Link href="/" className="flex items-center gap-2 group z-50 relative cursor-pointer" data-testid="link-home">
      <div className="relative w-8 h-8 md:w-10 md:h-10 flex items-center justify-center transition-transform duration-700 group-hover:rotate-180">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none">
          <defs>
            <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0F6E56" />
              <stop offset="100%" stopColor="#1D9E75" />
            </linearGradient>
          </defs>
          <path d="M50 10 L85 70 L15 70 Z" stroke="url(#logo-grad)" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" className="opacity-80" />
          <path d="M50 25 Q35 50 15 70" stroke="url(#logo-grad)" strokeWidth="4" strokeLinecap="round" />
          <path d="M85 70 Q50 60 15 70" stroke="url(#logo-grad)" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 25 Q65 50 85 70" stroke="url(#logo-grad)" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <span className="absolute text-[10px] md:text-xs font-bold text-primary">G</span>
      </div>
      <div className="flex flex-col md:flex-row md:items-baseline md:gap-1">
        <span className="text-lg md:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">Recycle</span>
        <span className="text-lg md:text-xl font-light tracking-tight text-foreground group-hover:text-primary transition-colors">Gujarat</span>
      </div>
      <span className="absolute -top-1 -right-3 w-2 h-2 rounded-full bg-accent animate-pulse"></span>
    </Link>
  );

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <Logo />
          
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path} className={`text-sm font-medium transition-colors hover:text-accent relative py-2 ${location === link.path ? 'text-accent' : 'text-foreground/80'}`}>
                {link.name}
                {location === link.path && (
                  <motion.div layoutId="underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-accent" />
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex">
            <button className="bg-accent text-white px-5 py-2.5 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-primary transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200" onClick={() => document.dispatchEvent(new CustomEvent('toggle-chatbot'))}>
              <MessageSquare className="w-4 h-4" />
              Chat with us
            </button>
          </div>

          <button className="lg:hidden z-50 p-2 text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-white pt-24 px-6 pb-6 flex flex-col justify-between"
          >
            <nav className="flex flex-col gap-6 text-2xl font-heading font-bold">
              {navLinks.map((link) => (
                <Link key={link.path} href={link.path} onClick={() => setMobileMenuOpen(false)}>
                  <span className={`${location === link.path ? 'text-accent' : 'text-foreground'}`}>
                    {link.name}
                  </span>
                </Link>
              ))}
            </nav>
            <button className="bg-accent text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 mt-auto" onClick={() => { setMobileMenuOpen(false); document.dispatchEvent(new CustomEvent('toggle-chatbot')); }}>
              <MessageSquare className="w-5 h-5" />
              Chat with us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
