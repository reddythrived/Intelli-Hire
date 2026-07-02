"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle, Compass, ShieldCheck, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const steps = [
    {
      step: "Step 1",
      title: "Upload Your Resume",
      desc: "Add your resume to analyze your skills match, education summary, and get quick optimization tips."
    },
    {
      step: "Step 2",
      title: "Practice Mock Questions",
      desc: "Select a topic (HR, DSA, OOPs) and answer interactive questions while tracking focus metrics."
    },
    {
      step: "Step 3",
      title: "Improve and Grow",
      desc: "Review detailed scores, complexity reports, suggestions, and level up with XP points."
    }
  ];

  const faqs = [
    {
      q: "Is it free to practice on IntelliHire AI?",
      a: "Yes! IntelliHire AI is fully open for mock interview sessions, resume scanning, and coding sandbox prep."
    },
    {
      q: "How does the AI telemetry tracking work?",
      a: "We simulate and track facial focus, eye alignment, and micro-expressions locally to provide constructive feedback tips to improve your confidence."
    },
    {
      q: "What programming languages are supported in the Coding Sandbox?",
      a: "Currently, our interactive sandbox supports Python 3, C++ 17, and Java 11 for solving algorithmic challenges."
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neonCyan/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-neonPurple/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Welcome Hero Panel */}
      <div className="max-w-4xl w-full text-center space-y-8 pt-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md text-xs font-semibold text-neonCyan border border-white/10 hover:border-neonCyan/40 transition-all cursor-default">
          <span className="w-1.5 h-1.5 rounded-full bg-neonCyan pulse-indicator" />
          Introducing IntelliHire AI v2.0
        </div>
        
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight leading-[1.15] text-white">
          Prepare for Your Next Interview <br />
          <span className="text-gradient">With Full Confidence</span>
        </h1>
        
        <p className="text-base md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Unlock your dream career. Practice interactive real-time mock interviews, evaluate resumes for ATS metrics, and solve coding challenges in a sleek developer ecosystem.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
          <Link href="/dashboard" className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-slate-950 font-bold hover:scale-[1.03] active:scale-[0.98] transition-all text-center flex items-center justify-center gap-2 shadow-[0_4px_30px_rgba(0,242,254,0.3)]">
            Go to Dashboard <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/interview" className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 active:bg-white/5 hover:border-white/20 transition-all text-center font-bold">
            Start Mock Session
          </Link>
        </div>
      </div>

      {/* Steps Guideline */}
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 relative z-10">
        {steps.map((s, idx) => (
          <div key={idx} className="glass-card p-8 rounded-2xl text-left hover:scale-[1.02] transition-all">
            <span className="text-xs font-bold text-neonCyan uppercase tracking-widest block mb-3">{s.step}</span>
            <h3 className="text-xl font-bold mb-3 text-white">{s.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Interactive FAQ Section */}
      <div className="max-w-3xl w-full mt-32 border-t border-white/10 pt-20 pb-12 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-10 text-white">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="glass-panel rounded-2xl overflow-hidden border border-white/5 transition-all"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center p-6 text-left font-semibold text-white hover:bg-white/[0.02] transition-all gap-4"
              >
                <span>{faq.q}</span>
                {activeFaq === idx ? (
                  <ChevronUp size={20} className="text-neonCyan flex-shrink-0" />
                ) : (
                  <ChevronDown size={20} className="text-slate-400 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeFaq === idx ? "max-h-40 border-t border-white/5" : "max-h-0"
                }`}
              >
                <div className="p-6 text-sm text-slate-400 leading-relaxed bg-white/[0.01]">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

