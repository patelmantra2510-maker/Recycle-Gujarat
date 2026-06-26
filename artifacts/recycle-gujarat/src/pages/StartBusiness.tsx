import React, { useState } from 'react';
import { FadeIn } from '@/components/FadeIn';
import { 
  CheckCircle2, Building, Stamp, FileCheck, ShieldCheck, 
  Banknote, Factory, ArrowRightLeft, TrendingUp, IndianRupee 
} from 'lucide-react';

export default function StartBusiness() {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      id: 1,
      title: "Choose Waste Type",
      icon: <CheckCircle2 className="w-6 h-6" />,
      content: "Decide your niche: Plastic, E-Waste, Paper, Construction, or Organic. Each requires different setup costs, machinery, and specific pollution control board licenses. E-waste has high margins but strict compliance; plastic has consistent volume."
    },
    {
      id: 2,
      title: "Register as MSME",
      icon: <Stamp className="w-6 h-6" />,
      content: "Register on the Udyam portal. It's free and entirely online. This is the master key that unlocks government subsidies, priority lending, and the 25% capital subsidy scheme."
    },
    {
      id: 3,
      title: "Apply for GIDC Land",
      icon: <Building className="w-6 h-6" />,
      content: "Visit gidc.gujarat.gov.in. Gujarat has 239 industrial estates with a 3-category pricing model. Recycling units often qualify for concessional rates under the circular economy push."
    },
    {
      id: 4,
      title: "Get CPCB + SPCB Approvals",
      icon: <FileCheck className="w-6 h-6" />,
      content: "Mandatory compliance. Apply for Consent to Establish (CTE) before building, and Consent to Operate (CTO) before starting production. In Gujarat, GPCB handles this via the XGN portal."
    },
    {
      id: 5,
      title: "EPR Authorization",
      icon: <ShieldCheck className="w-6 h-6" />,
      content: "Register on the central CPCB EPR portal if you are processing plastic, e-waste, or battery waste. This legalizes you to issue EPR certificates to producers."
    },
    {
      id: 6,
      title: "Apply for Subsidies",
      icon: <Banknote className="w-6 h-6" />,
      content: "Stack your benefits: Apply for MSME capital subsidy + Startup Gujarat grants (₹30L) + National Critical Mineral schemes if applicable. Approvals take 2-4 months."
    },
    {
      id: 7,
      title: "Set Up Plant",
      icon: <Factory className="w-6 h-6" />,
      content: "Depending on capacity, you need 500 sqm to 2000 sqm. Set up shredders, extruders, washing lines, and mandatory Effluent Treatment Plants (ETP) as per GPCB norms."
    },
    {
      id: 8,
      title: "Start EPR Credit Trading",
      icon: <ArrowRightLeft className="w-6 h-6" />,
      content: "Generate secondary raw material. Register your output on the CPCB portal and sell EPR credits to large consumer brands needing to meet their 2026 targets. This is pure recurring revenue."
    }
  ];

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 mt-10">
        
        <FadeIn>
          <div className="max-w-3xl mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6">
              Launch Your <span className="text-gradient">Recycling Startup</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Indian government is heavily incentivizing the shift to a circular economy. Follow this 8-step roadmap to navigate compliance, secure funding, and launch your facility in Gujarat.
            </p>
          </div>
        </FadeIn>

        {/* Timeline & Content Split */}
        <div className="flex flex-col lg:flex-row gap-12 mb-24">
          
          {/* Left: Timeline Navigation */}
          <div className="lg:w-1/3 shrink-0">
            <div className="bg-white rounded-3xl p-6 border border-border shadow-sm sticky top-32">
              <h3 className="font-heading font-bold text-xl mb-6">The Roadmap</h3>
              <div className="space-y-2">
                {steps.map((step) => (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(step.id)}
                    className={`w-full text-left flex items-center gap-4 p-4 rounded-xl transition-all ${
                      activeStep === step.id 
                        ? 'bg-primary text-white shadow-md' 
                        : 'hover:bg-gray-50 text-foreground/70'
                    }`}
                  >
                    <div className={`shrink-0 ${activeStep === step.id ? 'text-accent' : 'text-foreground/40'}`}>
                      {step.icon}
                    </div>
                    <span className="font-bold text-sm md:text-base">
                      Step {step.id}: {step.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Content Panel */}
          <div className="lg:w-2/3">
            <FadeIn key={activeStep}>
              <div className="bg-primary rounded-3xl p-8 md:p-12 shadow-xl text-white h-full relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
                
                <div className="relative z-10">
                  <div className="inline-block bg-white/10 px-4 py-1.5 rounded-full text-accent font-bold tracking-wide text-sm mb-6">
                    STEP {activeStep} OF 8
                  </div>
                  <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                    {steps[activeStep - 1].title}
                  </h2>
                  <p className="text-lg text-white/80 leading-relaxed mb-8">
                    {steps[activeStep - 1].content}
                  </p>
                  
                  {activeStep === 1 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                        <h4 className="font-bold text-lime-400 mb-2">High Volume</h4>
                        <p className="text-sm text-white/70">Plastic (PET/HDPE), Paper, Cardboard</p>
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                        <h4 className="font-bold text-accent mb-2">High Margin</h4>
                        <p className="text-sm text-white/70">E-Waste, Battery Recycling, Critical Minerals</p>
                      </div>
                    </div>
                  )}

                  {activeStep === 8 && (
                    <button className="bg-accent text-white px-8 py-3 rounded-xl font-bold hover:bg-white hover:text-primary transition-colors shadow-lg">
                      Register on CPCB Portal
                    </button>
                  )}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Cost Snapshot Cards */}
        <FadeIn delay={0.2}>
          <h3 className="text-3xl font-heading font-bold mb-8">Financial Projections</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow">
              <h4 className="text-xl font-bold font-heading mb-4">Plastic Recycling</h4>
              <div className="flex items-center gap-2 mb-2 text-primary font-bold text-2xl">
                <IndianRupee className="w-6 h-6" /> 5–25 Lakh
              </div>
              <p className="text-sm text-muted-foreground mb-6 uppercase tracking-wider font-bold">Setup Cost</p>
              <div className="pt-4 border-t border-border">
                <span className="text-accent font-bold flex items-center gap-1"><TrendingUp className="w-4 h-4" /> ₹1–3 lakh/month profit</span>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow">
              <h4 className="text-xl font-bold font-heading mb-4">E-Waste Processing</h4>
              <div className="flex items-center gap-2 mb-2 text-primary font-bold text-2xl">
                <IndianRupee className="w-6 h-6" /> 15–50 Lakh
              </div>
              <p className="text-sm text-muted-foreground mb-6 uppercase tracking-wider font-bold">Setup Cost</p>
              <div className="pt-4 border-t border-border">
                <span className="text-accent font-bold flex items-center gap-1"><TrendingUp className="w-4 h-4" /> High margin mineral recovery</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow">
              <h4 className="text-xl font-bold font-heading mb-4">Construction Debris</h4>
              <div className="flex items-center gap-2 mb-2 text-primary font-bold text-2xl">
                <IndianRupee className="w-6 h-6" /> 20–50 Lakh
              </div>
              <p className="text-sm text-muted-foreground mb-6 uppercase tracking-wider font-bold">Setup Cost</p>
              <div className="pt-4 border-t border-border">
                <span className="text-accent font-bold flex items-center gap-1"><TrendingUp className="w-4 h-4" /> ₹5–10 lakh/month revenue</span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Success Stories Preview */}
        <FadeIn delay={0.4}>
          <h3 className="text-3xl font-heading font-bold mb-8">They Did It First</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-lg group">
              <div className="h-48 bg-gradient-to-br from-primary to-accent p-6 flex flex-col justify-end relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                <h4 className="text-2xl font-bold text-white relative z-10">Scrapji</h4>
                <p className="text-white/80 relative z-10">Thane, Maharashtra</p>
              </div>
              <div className="bg-white p-6 border-x border-b border-border rounded-b-2xl">
                <p className="text-foreground font-medium">1,300+ customers, 2,000+ pickups, ₹11 lakh first-year revenue connecting households to recyclers.</p>
              </div>
            </div>
            
            <div className="rounded-2xl overflow-hidden shadow-lg group">
              <div className="h-48 bg-gradient-to-br from-accent to-lime-600 p-6 flex flex-col justify-end relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                <h4 className="text-2xl font-bold text-white relative z-10">Recykal</h4>
                <p className="text-white/80 relative z-10">Hyderabad</p>
              </div>
              <div className="bg-white p-6 border-x border-b border-border rounded-b-2xl">
                <p className="text-foreground font-medium">AI-powered waste platform, connects the informal waste sector to massive industrial buyers digitally.</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg group">
              <div className="h-48 bg-gradient-to-br from-lime-600 to-primary p-6 flex flex-col justify-end relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                <h4 className="text-2xl font-bold text-white relative z-10">Phool.co</h4>
                <p className="text-white/80 relative z-10">Kanpur</p>
              </div>
              <div className="bg-white p-6 border-x border-b border-border rounded-b-2xl">
                <p className="text-foreground font-medium">Converts 800M MT of temple flower waste into premium incense and fertilizer. Employs 1000+ women.</p>
              </div>
            </div>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}
