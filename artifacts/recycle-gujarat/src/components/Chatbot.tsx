import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Namaste! I'm the RecycleGujarat Assistant. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleToggle = () => setIsOpen(prev => !prev);
    document.addEventListener('toggle-chatbot', handleToggle);
    return () => document.removeEventListener('toggle-chatbot', handleToggle);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const quickReplies = [
    "Waste segregation help",
    "Find recycling center",
    "Government schemes",
    "Start a business",
    "EPR rules"
  ];

  const getBotResponse = (input: string) => {
    const text = input.toLowerCase();
    if (text.includes('electronics') || text.includes('e-waste') || text.includes('find') || text.includes('center')) {
      return "Gujarat has GIDC-approved e-waste centers in Ahmedabad, Surat, Vadodara, Rajkot, and Gandhinagar. Check our Gujarat Map page for the nearest one.";
    }
    if (text.includes('plastic') || text.includes('epr')) {
      return "It depends on the type. Hard plastics (PET, HDPE) are recyclable in dry/blue bins. From April 2026, EPR rules mandate producers collect and recycle them.";
    }
    if (text.includes('bin') || text.includes('segregation') || text.includes('where do i throw')) {
      return "Green = wet/biodegradable waste. Blue = dry recyclable waste. Red = domestic hazardous waste (batteries, medicines, diapers).";
    }
    if (text.includes('clean') || text.includes('city') || text.includes('ahmedabad')) {
      return "Ahmedabad became India's #1 cleanest city in Swachh Survekshan 2024-25 — first time ever. Surat is #2.";
    }
    if (text.includes('business') || text.includes('start')) {
      return "8 steps: 1) Choose waste type 2) Register MSME 3) GIDC land 4) CPCB/SPCB approvals 5) EPR auth 6) Apply subsidies 7) Set up plant 8) EPR credit trading.";
    }
    if (text.includes('scheme') || text.includes('subsidy')) {
      return "The government offers ₹30 lakh startup grants, MSME capital subsidies up to 25%, and concessional GIDC land for recycling units. See our Schemes page!";
    }
    return "Great question! Explore our pages for detailed info, or try one of the quick options above.";
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', text }]);
    setInputValue('');
    
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: getBotResponse(text) }]);
    }, 600);
  };

  // TODO: Replace with actual Noupe chatbot embed script when backend is available

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 bg-accent text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center z-40 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute top-0 right-0 w-3 h-3 bg-white border-2 border-accent rounded-full animate-pulse"></span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 w-full max-w-[360px] h-[500px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden border border-border"
          >
            <div className="bg-primary text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                <span className="font-heading font-bold">RecycleGujarat Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${msg.role === 'user' ? 'bg-accent text-white rounded-br-sm' : 'bg-white text-foreground border border-border shadow-sm rounded-bl-sm'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 bg-white border-t border-border">
              <div className="flex flex-wrap gap-2 mb-3">
                {quickReplies.map((reply, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleSend(reply)}
                    className="text-[11px] px-3 py-1.5 bg-accent/10 text-primary hover:bg-accent hover:text-white transition-colors rounded-full border border-accent/20"
                  >
                    {reply}
                  </button>
                ))}
              </div>
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
                className="flex items-center gap-2 relative"
              >
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full bg-gray-100 rounded-full pl-4 pr-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                />
                <button type="submit" className="absolute right-2 text-accent hover:text-primary transition-colors p-1" disabled={!inputValue.trim()}>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
