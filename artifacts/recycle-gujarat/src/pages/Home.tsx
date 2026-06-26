import React, { useEffect, useRef, useState } from 'react';
import { ContactUs } from '@/components/ContactUs';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Leaf, Zap, BarChart3, Building, Mail } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [wasteGenerated, setWasteGenerated] = useState(0);

  // Counter animation
  useEffect(() => {
    // Starting value roughly based on time passed in 2025
    const startDate = new Date('2025-01-01T00:00:00');
    const now = new Date();
    const diffSeconds = (now.getTime() - startDate.getTime()) / 1000;
    // 160,000 MT/day = 1.85 kg/sec roughly
    const initialWaste = diffSeconds * 1.85;
    
    setWasteGenerated(initialWaste);

    const interval = setInterval(() => {
      setWasteGenerated(prev => prev + 0.185);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // 3D Canvas Particle Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const isMobile = window.innerWidth < 768;
    const numParticles = isMobile ? 60 : 120;

    class Particle {
      x: number;
      y: number;
      z: number;
      radius: number;
      color: string;
      speedZ: number;

      constructor() {
        this.x = (Math.random() - 0.5) * window.innerWidth * 2;
        this.y = (Math.random() - 0.5) * window.innerHeight * 2;
        this.z = Math.random() * 1000;
        this.radius = Math.random() * 1.5 + 0.5;
        
        const colors = ['#1D9E75', '#97C459', '#0F6E56'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speedZ = Math.random() * 2 + 0.5;
      }

      update() {
        this.z -= this.speedZ;
        if (this.z <= 0) {
          this.z = 1000;
          this.x = (Math.random() - 0.5) * window.innerWidth * 2;
          this.y = (Math.random() - 0.5) * window.innerHeight * 2;
        }
      }

      draw(ctx: CanvasRenderingContext2D, focalLength: number) {
        if (this.z <= 0) return;
        
        const scale = focalLength / this.z;
        const w = canvas!.width;
        const h = canvas!.height;
        const screenX = w / 2 + this.x * scale;
        const screenY = h / 2 + this.y * scale;
        const r = Math.max(0.1, this.radius * scale);
        
        // Don't draw if outside screen
        if (screenX < 0 || screenX > w || screenY < 0 || screenY > h) return;

        ctx.beginPath();
        ctx.arc(screenX, screenY, r, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        
        // Add glow based on proximity
        const opacity = Math.min(1, Math.max(0.1, 1 - (this.z / 1000)));
        ctx.globalAlpha = opacity;
        
        ctx.shadowBlur = r * 2;
        ctx.shadowColor = this.color;
        
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
      }
    };

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX - window.innerWidth / 2) * 0.05;
      targetMouseY = (e.clientY - window.innerHeight / 2) * 0.05;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    
    resize();

    const focalLength = 500;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.1;
      mouseY += (targetMouseY - mouseY) * 0.1;

      // Draw lines between close particles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        
        // Apply parallax
        particles[i].x += mouseX * 0.5 * (1000 - particles[i].z) / 1000;
        particles[i].y += mouseY * 0.5 * (1000 - particles[i].z) / 1000;
        
        particles[i].draw(ctx, focalLength);

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dz = particles[i].z - particles[j].z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < 100) {
            const scaleI = focalLength / particles[i].z;
            const scaleJ = focalLength / particles[j].z;
            
            const screenXI = canvas.width / 2 + particles[i].x * scaleI;
            const screenYI = canvas.height / 2 + particles[i].y * scaleI;
            const screenXJ = canvas.width / 2 + particles[j].x * scaleJ;
            const screenYJ = canvas.height / 2 + particles[j].y * scaleJ;

            ctx.beginPath();
            ctx.moveTo(screenXI, screenYI);
            ctx.lineTo(screenXJ, screenYJ);
            
            const opacity = (1 - dist / 100) * 0.3 * (1 - (particles[i].z / 1000));
            ctx.strokeStyle = `rgba(29, 158, 117, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const heading1 = "Turn Waste".split(" ");
  const heading2 = "Into Wealth.".split(" ");

  const statCards = [
    { value: "$13.6 Billion", label: "India waste management market 2025", icon: <BarChart3 className="w-8 h-8 text-accent" /> },
    { value: "62 Million MT", label: "waste generated annually", icon: <Building className="w-8 h-8 text-accent" /> },
    { value: "Only 28%", label: "scientifically processed", icon: <Leaf className="w-8 h-8 text-accent" /> },
    { value: "6x More Jobs", label: "recycling vs non-recycling", icon: <Zap className="w-8 h-8 text-accent" /> },
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden bg-primary">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
        
        {/* Floating CSS 3D Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ perspective: '1000px' }}>
          <motion.div 
            animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 right-1/4 w-64 h-64 border border-accent/20 rounded-3xl"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="absolute inset-0 border border-accent/20 rounded-3xl" style={{ transform: 'translateZ(50px)' }}></div>
            <div className="absolute inset-0 border border-accent/20 rounded-3xl" style={{ transform: 'translateZ(-50px)' }}></div>
          </motion.div>
          
          <motion.div
            animate={{ y: [0, -30, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] left-[15%] text-accent/30"
          >
            <Leaf className="w-16 h-16" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 40, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[30%] right-[10%] text-lime-400/20"
          >
            <Leaf className="w-24 h-24" />
          </motion.div>

          <motion.div
            animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-accent"
            style={{ boxShadow: '0 0 100px rgba(29, 158, 117, 0.1) inset' }}
          ></motion.div>
        </div>

        <div className="container relative z-10 px-4 md:px-8 text-center flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark mb-8 border-accent/30"
          >
            <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse"></span>
            <span className="text-white/90 text-sm font-medium tracking-wide">Gujarat's #1 Recycling Portal</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-[80px] font-bold tracking-tight leading-[1.1] mb-6 drop-shadow-2xl">
            <div className="overflow-hidden flex flex-wrap justify-center gap-x-4">
              {heading1.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="text-white inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </div>
            <div className="overflow-hidden flex flex-wrap justify-center gap-x-4">
              {heading2.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: (heading1.length + i) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-lime-400 inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            India generates 62 million tonnes of waste every year. Gujarat is leading the change. Join the revolution.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/schemes" className="px-8 py-4 bg-accent text-white rounded-full font-bold text-lg hover:bg-lime-500 hover:text-primary transition-all duration-300 transform hover:-translate-y-1 shadow-[0_10px_40px_rgba(29,158,117,0.4)] flex items-center justify-center gap-2 group">
              Explore Schemes <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/tools" className="px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              Take the Quiz
            </Link>
          </motion.div>
        </div>

        {/* Live Counter Card positioned at bottom */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="absolute bottom-8 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-full md:max-w-xl z-20"
        >
          <div className="glass-dark rounded-2xl p-6 border-accent/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 h-1 bg-gradient-to-r from-accent to-lime-400 animate-pulse w-full"></div>
            <p className="text-white/60 uppercase tracking-widest text-xs font-bold mb-1">India has generated</p>
            <div className="text-4xl md:text-5xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent to-white mb-1 tabular-nums">
              {wasteGenerated.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
            </div>
            <p className="text-white/80 text-sm md:text-base font-medium mb-3">kg of waste since you opened this page</p>
            <p className="text-white/40 text-xs italic">Based on 160,000 MT/day = 1.85 kg/sec</p>
          </div>
        </motion.div>
      </section>

      {/* Get In Touch CTA */}
      <section className="py-20 bg-white relative z-10">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
              <Mail className="w-4 h-4" />
              We're here to help
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Have a question?{' '}
              <span className="text-accent">Get in touch.</span>
            </h2>
            <p className="text-foreground/60 text-lg max-w-xl mx-auto mb-8">
              Whether it's about recycling, government schemes, or starting your green business — we'd love to hear from you.
            </p>
            <button
              onClick={() => {
                const el = document.getElementById('contact-us');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Get In Touch <ArrowRight className="w-5 h-5" />
            </button>
          </FadeIn>
        </div>
      </section>

      <ContactUs />

      {/* Stats Section */}
      <section className="py-24 bg-primary text-white relative z-10 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="glass-dark rounded-2xl p-8 border-white/10 hover:border-accent/50 transition-colors relative group h-full flex flex-col justify-between">
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-accent/0 group-hover:bg-accent transition-all duration-300"></div>
                  <div>
                    <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      {stat.icon}
                    </div>
                    <div className="text-4xl font-bold font-heading mb-2 text-white group-hover:text-accent transition-colors">{stat.value}</div>
                  </div>
                  <p className="text-white/70 text-lg leading-snug">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
