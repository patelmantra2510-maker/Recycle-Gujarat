import React, { useRef, useEffect, useState } from 'react';
import { Mail, Globe, MapPin } from 'lucide-react';

export function ContactUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Query about Nirmal Gujarat');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'This field is required';
    if (!email.trim()) e.email = 'This field is required';
    if (!subject.trim()) e.subject = 'This field is required';
    if (!message.trim()) e.message = 'This field is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1&to=recyclegujarathelp@gmail.com` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.open(gmailUrl, '_blank');
  };

  const inputClass =
    'w-full rounded-xl px-[18px] py-[14px] text-[15px] font-["Inter"] text-white ' +
    'bg-white/[0.08] border border-white/20 placeholder:text-white/40 ' +
    'focus:outline-none focus:border-[#1D9E75] focus:shadow-[0_0_0_3px_rgba(29,158,117,0.2)] ' +
    'transition-all duration-200';

  return (
    <section
      id="contact-us"
      ref={sectionRef}
      className="bg-[#0F6E56] py-20 px-4"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}
    >
      <div className="container mx-auto max-w-2xl">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2
            className="text-white font-bold mb-3"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(28px, 5vw, 42px)' }}
          >
            Get In Touch
          </h2>
          <p className="text-white/85 text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
            Have a question about recycling, schemes, or starting your business? We'd love to hear from you.
          </p>
        </div>

        {/* Glassmorphism card */}
        <div
          className="rounded-3xl p-8 md:p-10"
          style={{
            backdropFilter: 'blur(16px)',
            background: 'rgba(255,255,255,0.10)',
            border: '1px solid rgba(255,255,255,0.20)',
          }}
        >
          {/* Contact info rows */}
          <div className="space-y-5 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#1D9E75]/20 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#1D9E75]" />
              </div>
              <div>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=recyclegujarathelp@gmail.com&su=Query from Nirmal Gujarat Website"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white text-[15px] hover:text-[#1D9E75] underline-offset-2 hover:underline cursor-pointer transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  recyclegujarathelp@gmail.com
                </a>
                <span className="ml-2 text-[12px] text-[#1D9E75]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Open Gmail →
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#1D9E75]/20 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5 text-[#1D9E75]" />
              </div>
              <span className="text-white text-[15px]" style={{ fontFamily: 'Inter, sans-serif' }}>
                Nirmal Gujarat — Gujarat's Recycling Portal
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#1D9E75]/20 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#1D9E75]" />
              </div>
              <span className="text-white text-[15px]" style={{ fontFamily: 'Inter, sans-serif' }}>
                Gujarat, India
              </span>
            </div>
          </div>

          <div className="border-t border-white/10 mb-8" />

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => { setName(e.target.value); setErrors((prev) => ({ ...prev, name: '' })); }}
                className={inputClass}
                data-testid="input-name"
              />
              {errors.name && <p className="text-red-400 text-xs mt-1 ml-1">{errors.name}</p>}
            </div>

            <div>
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((prev) => ({ ...prev, email: '' })); }}
                className={inputClass}
                data-testid="input-email"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1 ml-1">{errors.email}</p>}
            </div>

            <div>
              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => { setSubject(e.target.value); setErrors((prev) => ({ ...prev, subject: '' })); }}
                className={inputClass}
                data-testid="input-subject"
              />
              {errors.subject && <p className="text-red-400 text-xs mt-1 ml-1">{errors.subject}</p>}
            </div>

            <div>
              <textarea
                rows={4}
                placeholder="Your message..."
                value={message}
                onChange={(e) => { setMessage(e.target.value); setErrors((prev) => ({ ...prev, message: '' })); }}
                className={`${inputClass} resize-none`}
                data-testid="input-message"
              />
              {errors.message && <p className="text-red-400 text-xs mt-1 ml-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl font-bold text-white text-[15px] bg-[#1D9E75] hover:bg-[#0F6E56] border border-[#1D9E75] transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 mt-2"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              data-testid="button-send-gmail"
            >
              Send via Gmail →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
