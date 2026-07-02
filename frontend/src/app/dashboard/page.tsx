"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, FileText, ChevronRight, Zap, Award, Calendar, CheckSquare, Sparkles } from "lucide-react";

export default function Dashboard() {
  const [streak] = useState(3);
  const [xp] = useState(120);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 p-6 md:p-12 relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neonPurple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neonCyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neonCyan uppercase tracking-widest mb-1.5">
              <Sparkles size={14} className="pulse-indicator" /> Candidate Analytics
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">Welcome Back! 👋</h1>
            <p className="text-slate-400 mt-1">Here is a quick overview of your interview prep performance.</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <div className="glass-panel px-6 py-3 rounded-2xl flex-1 md:flex-initial text-center min-w-[120px]">
              <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider mb-1">Streak</span>
              <span className="text-lg font-bold text-neonCyan flex items-center justify-center gap-1">
                <Zap size={16} className="fill-neonCyan" /> {streak} Days
              </span>
            </div>
            <div className="glass-panel px-6 py-3 rounded-2xl flex-1 md:flex-initial text-center min-w-[120px]">
              <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider mb-1">Experience</span>
              <span className="text-lg font-bold text-neonPurple flex items-center justify-center gap-1">
                <Award size={16} /> {xp} XP
              </span>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="glass-card p-8 rounded-2xl flex flex-col justify-between hover:scale-[1.01] transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-neonCyan/5 rounded-full blur-2xl group-hover:bg-neonCyan/10 transition-all" />
            <div>
              <div className="p-3 rounded-xl bg-neonCyan/10 border border-neonCyan/20 w-fit mb-6">
                <BookOpen size={24} className="text-neonCyan" />
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-neonCyan transition-colors">
                Practice Mock Interview
              </h3>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                Refine verbal explanations, technical keywords, and confidence metrics under topics like DSA, DBMS, AIML, or HR.
              </p>
            </div>
            <div className="pt-8">
              <Link href="/interview" className="inline-flex items-center gap-1.5 text-sm font-bold text-neonCyan hover:gap-2.5 transition-all">
                Open Interview Room <ChevronRight size={16} />
              </Link>
            </div>
          </div>

          <div className="glass-card p-8 rounded-2xl flex flex-col justify-between hover:scale-[1.01] transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-neonPurple/5 rounded-full blur-2xl group-hover:bg-neonPurple/10 transition-all" />
            <div>
              <div className="p-3 rounded-xl bg-neonPurple/10 border border-neonPurple/20 w-fit mb-6">
                <FileText size={24} className="text-neonPurple" />
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-neonPurple transition-colors">
                Scan Resume with AI
              </h3>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                Scan PDF or Word resumes instantly. Review scoring algorithms, extract skills automatically, and patch key gaps.
              </p>
            </div>
            <div className="pt-8">
              <Link href="/resume" className="inline-flex items-center gap-1.5 text-sm font-bold text-neonPurple hover:gap-2.5 transition-all">
                Analyze Resume Now <ChevronRight size={16} />
              </Link>
            </div>
          </div>

        </div>

        {/* Practice History Section */}
        <div className="glass-panel p-8 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <CheckSquare size={18} className="text-neonCyan" /> Practice Activity Logs
            </h3>
            <span className="text-xs text-slate-500 font-semibold">Showing latest mock results</span>
          </div>

          <div className="space-y-4">
            {[
              { topic: "DSA Mock Prep", score: 85, date: "Yesterday", status: "Highly Rated" },
              { topic: "System DBMS Test", score: 92, date: "May 27, 2026", status: "Perfect Score" }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-xl bg-white/[0.02] border border-white/5 gap-4 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <div>
                    <span className="text-sm font-bold text-slate-200">{item.topic}</span>
                    <span className="text-[10px] text-slate-500 block sm:hidden mt-0.5">{item.date}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                  <span className="hidden sm:inline text-xs text-slate-400 font-medium flex items-center gap-1">
                    <Calendar size={12} /> {item.date}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                      {item.status}
                    </span>
                    <span className="text-base font-extrabold text-neonCyan bg-neonCyan/5 border border-neonCyan/10 px-3 py-1 rounded-xl">
                      {item.score}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

