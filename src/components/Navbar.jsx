
import { Brain, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative z-50 border-b border-white/10 bg-slate-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-violet-600 p-2">
            <Brain size={23} className="text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-white">
            Quiz<span className="text-violet-400">Master</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="text-sm text-slate-300 transition hover:text-violet-400">Home</a>
          <a href="#categories" className="text-sm text-slate-300 transition hover:text-violet-400">Categories</a>
          <a href="#features" className="text-sm text-slate-300 transition hover:text-violet-400">Features</a>
          <a href="#about" className="text-sm text-slate-300 transition hover:text-violet-400">About</a>
        </div>

        <a
          href="/quiz"
          className="hidden rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 md:inline-block"
        >
          Start Quiz
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-slate-900 px-6 py-6 md:hidden">
          <a onClick={() => setMenuOpen(false)} href="#home" className="text-slate-300">Home</a>
          <a onClick={() => setMenuOpen(false)} href="#categories" className="text-slate-300">Categories</a>
          <a onClick={() => setMenuOpen(false)} href="#features" className="text-slate-300">Features</a>
          <a onClick={() => setMenuOpen(false)} href="#about" className="text-slate-300">About</a>
          <a href="/quiz" className="rounded-full bg-violet-600 px-5 py-3 text-center font-semibold text-white">Start Quiz</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
