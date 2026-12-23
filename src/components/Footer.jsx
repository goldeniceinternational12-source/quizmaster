
import { Brain, Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-10 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">

        <div className="flex items-center gap-2">
          <Brain size={25} className="text-violet-400" />

          <span className="text-xl font-bold text-white">
            Quiz<span className="text-violet-400">Master</span>
          </span>
        </div>

        <p className="flex items-center gap-2 text-center text-sm">
          © {new Date().getFullYear()} QuizMaster. Made with
          <Heart size={15} className="fill-red-500 text-red-500" />
        </p>

        <p className="text-sm">
          Learn. Challenge. Achieve.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
