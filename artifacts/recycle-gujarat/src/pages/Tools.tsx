import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Award, BrainCircuit, ArrowRight, RefreshCcw } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

export default function Tools() {
  const [calcData, setCalcData] = useState({ people: 4, city: 'Ahmedabad', lifestyle: 'Average' });
  const [calcResult, setCalcResult] = useState<null | { waste: number, trees: number, recyclable: number, co2: number }>(null);

  const [subsidyStep, setSubsidyStep] = useState(1);
  const [subsidyData, setSubsidyData] = useState({ location: '', type: '', investment: '', msme: '' });
  const [subsidyResult, setSubsidyResult] = useState(false);

  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(false);

  const handleCalculate = () => {
    const multiplier = calcData.lifestyle === 'Minimal' ? 0.8 : calcData.lifestyle === 'Heavy' ? 1.3 : 1;
    const kgPerYear = 0.7 * 365 * calcData.people * multiplier;
    
    setCalcResult({
      waste: kgPerYear,
      trees: (kgPerYear * 0.35) / 1000 * 17, // assuming 35% paper and 1 tonne = 17 trees
      recyclable: kgPerYear * 0.35,
      co2: (kgPerYear * 0.35) * 0.5
    });
  };

  const quizQuestions = [
    {
      q: "Where does a used pizza box go?",
      options: ["Green Bin", "Blue Bin", "Red Bin", "Trash"],
      answer: 1, // index of correct answer
      explanation: "Blue bin (dry waste), but if heavily soiled with grease, tear off the clean part for blue and put the greasy part in green (wet)."
    },
    {
      q: "Dead mobile phone bin?",
      options: ["Yellow E-Waste", "Blue Bin", "Red Bin", "Green Bin"],
      answer: 0,
      explanation: "Yellow bin or designated e-waste drop-off centers. Never put batteries in regular trash due to fire and chemical risks."
    },
    {
      q: "Can a plastic carry bag be recycled?",
      options: ["Yes always", "No never", "Only if clean", "Depends on type"],
      answer: 3,
      explanation: "Depends on type. Hard plastics are easily recycled. Single-use films are harder, but EPR covers them from 2026."
    },
    {
      q: "Expired medicines?",
      options: ["Flush drain", "Green Bin", "Red Hazardous", "Blue Bin"],
      answer: 2,
      explanation: "Red Hazardous bin. Flushing medicines contaminates the water supply."
    },
    {
      q: "Wet kitchen waste?",
      options: ["Red Bin", "Blue Bin", "Green Bin", "Any bin"],
      answer: 2,
      explanation: "Green bin. It should be composted, not sent to landfills where it creates methane gas."
    }
  ];

  const handleQuizAnswer = (idx: number) => {
    if (quizAnswered) return;
    setQuizAnswered(true);
    if (idx === quizQuestions[quizStep].answer) {
      setQuizScore(s => s + 1);
    }
  };

  const nextQuizQuestion = () => {
    setQuizAnswered(false);
    setQuizStep(s => s + 1);
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizScore(0);
    setQuizAnswered(false);
  };

  return (
    <div className="bg-[#1A2E25] min-h-screen pt-24 pb-20 text-white font-sans overflow-x-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        <FadeIn>
          <div className="text-center mb-16 mt-6">
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Interactive Tools</h1>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">Calculate your impact, check scheme eligibility, or test your segregation knowledge.</p>
          </div>
        </FadeIn>

        <div className="space-y-12">
          
          {/* TOOL 1: CALCULATOR */}
          <FadeIn delay={0.1}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 backdrop-blur-md">
              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
                <div className="bg-accent/20 p-3 rounded-2xl">
                  <Calculator className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold font-heading">Waste Impact Calculator</h2>
                  <p className="text-white/60">Discover your household's annual footprint</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-bold text-white/80 mb-4 uppercase tracking-wider">Household Size: {calcData.people} people</label>
                    <input 
                      type="range" min="1" max="10" 
                      value={calcData.people} 
                      onChange={e => setCalcData({...calcData, people: parseInt(e.target.value)})}
                      className="w-full accent-accent bg-white/10 h-2 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-white/80 mb-4 uppercase tracking-wider">City</label>
                    <select 
                      value={calcData.city}
                      onChange={e => setCalcData({...calcData, city: e.target.value})}
                      className="w-full bg-white/5 border border-white/20 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-accent"
                    >
                      <option className="bg-[#1A2E25]">Ahmedabad</option>
                      <option className="bg-[#1A2E25]">Surat</option>
                      <option className="bg-[#1A2E25]">Vadodara</option>
                      <option className="bg-[#1A2E25]">Rajkot</option>
                      <option className="bg-[#1A2E25]">Other Gujarat</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-white/80 mb-4 uppercase tracking-wider">Consumption Lifestyle</label>
                    <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
                      {['Minimal', 'Average', 'Heavy'].map(style => (
                        <button 
                          key={style}
                          onClick={() => setCalcData({...calcData, lifestyle: style})}
                          className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${calcData.lifestyle === style ? 'bg-accent text-white shadow-md' : 'text-white/60 hover:text-white'}`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={handleCalculate}
                    className="w-full bg-lime-500 text-primary font-black py-4 rounded-xl hover:bg-lime-400 transition-colors shadow-[0_0_20px_rgba(151,196,89,0.3)]"
                  >
                    Calculate My Impact
                  </button>
                </div>

                <div className="bg-black/20 rounded-2xl p-6 border border-white/5 relative overflow-hidden flex items-center justify-center min-h-[300px]">
                  <AnimatePresence mode="wait">
                    {!calcResult ? (
                      <motion.div 
                        key="empty"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="text-center text-white/40"
                      >
                        Enter your details and click calculate to see your impact.
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="result"
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
                        className="w-full grid grid-cols-2 gap-4"
                      >
                        <div className="bg-primary/40 border border-accent/30 rounded-xl p-4 text-center">
                          <div className="text-3xl font-black text-white mb-1 tabular-nums">{Math.round(calcResult.waste)}</div>
                          <div className="text-xs text-white/70 uppercase tracking-widest font-bold">Kg Waste/Year</div>
                        </div>
                        <div className="bg-primary/40 border border-lime-400/30 rounded-xl p-4 text-center">
                          <div className="text-3xl font-black text-lime-400 mb-1 tabular-nums">{Math.round(calcResult.recyclable)}</div>
                          <div className="text-xs text-white/70 uppercase tracking-widest font-bold">Kg Recyclable</div>
                        </div>
                        <div className="bg-primary/40 border border-white/20 rounded-xl p-4 text-center">
                          <div className="text-3xl font-black text-white mb-1 tabular-nums">{calcResult.trees.toFixed(1)}</div>
                          <div className="text-xs text-white/70 uppercase tracking-widest font-bold">Trees Saved</div>
                        </div>
                        <div className="bg-primary/40 border border-white/20 rounded-xl p-4 text-center">
                          <div className="text-3xl font-black text-white mb-1 tabular-nums">{Math.round(calcResult.co2)}</div>
                          <div className="text-xs text-white/70 uppercase tracking-widest font-bold">Kg CO2 Saved</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* TOOL 2: SUBSIDY CHECKER */}
          <FadeIn delay={0.2}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 backdrop-blur-md">
              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
                <div className="bg-blue-500/20 p-3 rounded-2xl">
                  <Award className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold font-heading">Subsidy Eligibility Checker</h2>
                  <p className="text-white/60">Find government grants for your startup in 4 steps</p>
                </div>
              </div>

              {!subsidyResult ? (
                <div className="max-w-2xl mx-auto">
                  <div className="flex gap-2 mb-8">
                    {[1,2,3,4].map(step => (
                      <div key={step} className={`h-1.5 flex-1 rounded-full ${step <= subsidyStep ? 'bg-blue-400' : 'bg-white/10'}`}></div>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    {subsidyStep === 1 && (
                      <motion.div key="1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                        <h3 className="text-xl font-bold mb-6">Are you based in Gujarat?</h3>
                        {['Yes', 'No', 'Planning to move'].map(opt => (
                          <button key={opt} onClick={() => { setSubsidyData({...subsidyData, location: opt}); setSubsidyStep(2); }} className="w-full text-left p-4 rounded-xl border border-white/10 hover:border-blue-400 hover:bg-blue-400/10 transition-colors font-medium">
                            {opt}
                          </button>
                        ))}
                      </motion.div>
                    )}
                    {subsidyStep === 2 && (
                      <motion.div key="2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                        <h3 className="text-xl font-bold mb-6">What type of recycling?</h3>
                        <div className="grid grid-cols-2 gap-4">
                          {['Plastic', 'E-Waste', 'Paper', 'Construction', 'Organic', 'Not sure yet'].map(opt => (
                            <button key={opt} onClick={() => { setSubsidyData({...subsidyData, type: opt}); setSubsidyStep(3); }} className="p-4 rounded-xl border border-white/10 hover:border-blue-400 hover:bg-blue-400/10 transition-colors font-medium text-center">
                              {opt}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                    {subsidyStep === 3 && (
                      <motion.div key="3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                        <h3 className="text-xl font-bold mb-6">Estimated investment?</h3>
                        {['Under ₹10L', '₹10L–₹50L', '₹50L–₹1Cr', 'Above ₹1Cr'].map(opt => (
                          <button key={opt} onClick={() => { setSubsidyData({...subsidyData, investment: opt}); setSubsidyStep(4); }} className="w-full text-left p-4 rounded-xl border border-white/10 hover:border-blue-400 hover:bg-blue-400/10 transition-colors font-medium">
                            {opt}
                          </button>
                        ))}
                      </motion.div>
                    )}
                    {subsidyStep === 4 && (
                      <motion.div key="4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                        <h3 className="text-xl font-bold mb-6">Are you MSME registered?</h3>
                        {['Yes', 'No', 'Will register now'].map(opt => (
                          <button key={opt} onClick={() => { setSubsidyData({...subsidyData, msme: opt}); setSubsidyResult(true); }} className="w-full text-left p-4 rounded-xl border border-white/10 hover:border-blue-400 hover:bg-blue-400/10 transition-colors font-medium">
                            {opt}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold text-lime-400">Match Found: 92% Eligibility</h3>
                    <button onClick={() => { setSubsidyStep(1); setSubsidyResult(false); }} className="text-sm text-white/50 hover:text-white underline">Start over</button>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-primary border border-accent rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-3 py-1 rounded-bl-xl">Top Match</div>
                      <h4 className="font-bold text-xl mb-2">Startup Gujarat Scheme</h4>
                      <p className="text-sm text-white/70 mb-4">You qualify for the nodal startup grant based on your location and planned MSME registration.</p>
                      <ul className="text-sm font-bold text-lime-300 space-y-1 mb-6">
                        <li>• ₹30 lakh capital grant</li>
                        <li>• ₹20,000/mo sustenance allowance</li>
                      </ul>
                      <button className="bg-white text-primary px-6 py-2 rounded-lg font-bold text-sm w-full hover:bg-gray-100 transition-colors">Apply on Portal</button>
                    </div>
                    
                    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                      <h4 className="font-bold text-xl mb-2">MSME Circular Economy</h4>
                      <p className="text-sm text-white/70 mb-4">Capital subsidy for machinery investment.</p>
                      <ul className="text-sm font-bold text-blue-300 space-y-1 mb-6">
                        <li>• 25% subsidy on equipment</li>
                        <li>• Fast-track approval</li>
                      </ul>
                      <button className="bg-white/10 text-white border border-white/20 px-6 py-2 rounded-lg font-bold text-sm w-full hover:bg-white/20 transition-colors">View Requirements</button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </FadeIn>

          {/* TOOL 3: QUIZ */}
          <FadeIn delay={0.3}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 backdrop-blur-md mb-10">
              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
                <div className="bg-orange-500/20 p-3 rounded-2xl">
                  <BrainCircuit className="w-8 h-8 text-orange-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold font-heading">Waste Segregation Quiz</h2>
                  <p className="text-white/60">Test your knowledge of the 3-bin system</p>
                </div>
              </div>

              {quizStep < quizQuestions.length ? (
                <div className="max-w-3xl mx-auto">
                  <div className="mb-8 flex justify-between items-center text-sm font-bold text-white/60">
                    <span>Question {quizStep + 1} of {quizQuestions.length}</span>
                    <span>Score: {quizScore}</span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-heading font-bold mb-8 text-center">{quizQuestions[quizStep].q}</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quizQuestions[quizStep].options.map((opt, idx) => (
                      <button 
                        key={idx}
                        onClick={() => handleQuizAnswer(idx)}
                        disabled={quizAnswered}
                        className={`p-6 rounded-2xl text-lg font-bold transition-all border-2 ${
                          quizAnswered 
                            ? idx === quizQuestions[quizStep].answer 
                              ? 'bg-lime-500/20 border-lime-500 text-lime-400' 
                              : 'bg-red-500/10 border-red-500/30 text-white/50'
                            : 'bg-black/20 border-white/10 hover:border-orange-400 hover:bg-orange-400/10'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {quizAnswered && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 bg-black/30 p-6 rounded-xl border border-white/10 text-center">
                      <p className="text-white/80 mb-6">{quizQuestions[quizStep].explanation}</p>
                      <button onClick={nextQuizQuestion} className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-400 transition-colors inline-flex items-center gap-2">
                        Next Question <ArrowRight className="w-5 h-5" />
                      </button>
                    </motion.div>
                  )}
                </div>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-xl mx-auto py-10">
                  <div className="text-6xl font-black text-orange-400 mb-6">{quizScore}/{quizQuestions.length}</div>
                  <h3 className="text-3xl font-heading font-bold mb-4">
                    {quizScore === 5 ? "Waste Hero! Gujarat needs more people like you." : 
                     quizScore >= 3 ? "Almost there! A little more learning and you'll ace it." : 
                     "Time to learn! Explore our Waste Guide page."}
                  </h3>
                  <button onClick={resetQuiz} className="mt-8 bg-white/10 text-white px-8 py-3 rounded-xl font-bold hover:bg-white/20 transition-colors inline-flex items-center gap-2 border border-white/20">
                    <RefreshCcw className="w-5 h-5" /> Retake Quiz
                  </button>
                </motion.div>
              )}
            </div>
          </FadeIn>

        </div>
      </div>
    </div>
  );
}
