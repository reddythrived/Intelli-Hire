import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "IntelliHire AI | Futuristic Interview Preparation Platform",
  description: "Next-gen AI interview simulation, ATS analyzer, real-time emotion tracker and NLP evaluator.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col justify-between bg-[#030712] text-slate-100 antialiased selection:bg-neonCyan/30 selection:text-white">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 w-full bg-[#030712]/70 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl font-extrabold tracking-wider text-white group-hover:opacity-90 transition-opacity">
              INTELLI<span className="text-gradient">HIRE AI</span>
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <Link href="/dashboard" className="hover:text-neonCyan transition-all hover:-translate-y-0.5">Dashboard</Link>
            <Link href="/resume" className="hover:text-neonCyan transition-all hover:-translate-y-0.5">Resume AI</Link>
            <Link href="/interview" className="hover:text-neonCyan transition-all hover:-translate-y-0.5">Mock Room</Link>
            <Link href="/coding" className="hover:text-neonCyan transition-all hover:-translate-y-0.5">Coding Sandbox</Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-slate-950 font-bold text-sm hover:scale-[1.03] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(0,242,254,0.25)]">
              Get Started
            </Link>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-grow w-full">{children}</main>

        {/* Footer */}
        <footer className="border-t border-white/5 py-8 text-center text-xs text-slate-500 bg-[#02040a]">
          <p>© {new Date().getFullYear()} IntelliHire AI. All rights reserved. Final Year AIML Major Project.</p>
        </footer>
      </body>
    </html>
  );
}

