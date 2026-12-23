
import {
  ArrowRight,
  Brain,
  Clock3,
  Trophy,
  Target,
  Code2,
  FlaskConical,
  Globe2,
  Calculator,
  BookOpen,
  CheckCircle2,
  Zap,
  ShieldCheck,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const categories = [
  {
    name: "General Knowledge",
    description: "Challenge yourself with interesting facts and questions.",
    icon: Globe2,
    questions: "20 Questions",
    color: "bg-blue-500/10 text-blue-400",
  },
  {
    name: "Technology",
    description: "Explore programming, computers and modern technology.",
    icon: Code2,
    questions: "15 Questions",
    color: "bg-violet-500/10 text-violet-400",
  },
  {
    name: "Science",
    description: "Discover the fascinating world of scientific knowledge.",
    icon: FlaskConical,
    questions: "15 Questions",
    color: "bg-emerald-500/10 text-emerald-400",
  },
  {
    name: "Mathematics",
    description: "Test your calculation and problem-solving abilities.",
    icon: Calculator,
    questions: "10 Questions",
    color: "bg-orange-500/10 text-orange-400",
  },
  {
    name: "Education",
    description: "Improve your knowledge with educational challenges.",
    icon: BookOpen,
    questions: "20 Questions",
    color: "bg-pink-500/10 text-pink-400",
  },
  {
    name: "Brain Challenge",
    description: "Put your reasoning and thinking skills to the test.",
    icon: Brain,
    questions: "10 Questions",
    color: "bg-cyan-500/10 text-cyan-400",
  },
];

const features = [
  {
    icon: Clock3,
    title: "Timed Questions",
    description: "Stay focused with a countdown timer for every question.",
  },
  {
    icon: Trophy,
    title: "Track Your Score",
    description: "See how well you perform as you progress through the quiz.",
  },
  {
    icon: Target,
    title: "Multiple Categories",
    description: "Choose from different topics and challenge your knowledge.",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    description: "Find out whether your answers are correct as you play.",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section id="home" className="relative overflow-hidden px-6 py-24 md:py-32">
          <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
                <Zap size={16} />
                Learn. Challenge. Achieve.
              </div>

              <h1 className="max-w-2xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
                Challenge Your Mind.
                <span className="block bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                  Test Your Knowledge.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
                Welcome to QuizMaster, where learning meets excitement.
                Answer questions, beat the clock, improve your knowledge
                and discover what you can achieve.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="/quiz"
                  className="inline-flex items-center gap-3 rounded-full bg-violet-600 px-8 py-4 font-bold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-1 hover:bg-violet-500"
                >
                  Start Playing
                  <ArrowRight size={20} />
                </a>

                <a
                  href="#categories"
                  className="rounded-full border border-slate-700 px-8 py-4 font-semibold text-slate-200 transition hover:border-violet-400 hover:text-violet-400"
                >
                  Explore Categories
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-8">
                <div>
                  <h3 className="text-3xl font-bold text-white">6+</h3>
                  <p className="mt-1 text-sm text-slate-500">Quiz Categories</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">100%</h3>
                  <p className="mt-1 text-sm text-slate-500">Interactive</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">24/7</h3>
                  <p className="mt-1 text-sm text-slate-500">Practice Anytime</p>
                </div>
              </div>
            </div>

            {/* HERO QUIZ CARD */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-r from-violet-600/30 to-blue-600/30 blur-2xl" />

              <div className="relative rounded-[2rem] border border-white/10 bg-slate-900 p-7 shadow-2xl md:p-9">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-400">YOUR NEXT CHALLENGE</p>
                    <h3 className="mt-2 text-2xl font-bold">Daily Quiz</h3>
                  </div>
                  <div className="rounded-2xl bg-violet-500/10 p-4 text-violet-400">
                    <Brain size={30} />
                  </div>
                </div>

                <div className="mt-9 rounded-2xl border border-white/10 bg-slate-950 p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Question 01 / 10</span>
                    <span className="flex items-center gap-2 text-sm font-semibold text-orange-400">
                      <Clock3 size={16} /> 00:30
                    </span>
                  </div>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[10%] rounded-full bg-violet-500" />
                  </div>

                  <h4 className="mt-7 text-xl font-bold leading-relaxed">
                    Which language is primarily used to build interactive web pages?
                  </h4>

                  <div className="mt-6 space-y-3">
                    {["JavaScript", "Python", "C++", "Java"].map((option, index) => (
                      <div
                        key={option}
                        className={`flex items-center justify-between rounded-xl border p-4 ${
                          index === 0
                            ? "border-violet-500 bg-violet-500/10 text-violet-300"
                            : "border-white/10 bg-slate-900 text-slate-300"
                        }`}
                      >
                        <span>{option}</span>
                        {index === 0 && <CheckCircle2 size={19} />}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Keep your mind active!</span>
                  <span className="font-semibold text-violet-400">Let's Go →</span>
                </div>
              </div>

              <div className="absolute -left-8 top-24 hidden rounded-2xl border border-white/10 bg-slate-900 p-4 shadow-xl sm:block">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
                    <Trophy size={22} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Your progress</p>
                    <p className="font-bold text-white">Keep improving!</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-6 bottom-20 hidden rounded-2xl border border-white/10 bg-slate-900 p-4 shadow-xl sm:block">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Your challenge</p>
                    <p className="font-bold text-white">Ready when you are</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section id="categories" className="bg-slate-900/60 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="font-bold uppercase tracking-[0.2em] text-violet-400">Explore & Learn</p>
              <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
                Choose Your Challenge
              </h2>
              <p className="mt-5 leading-7 text-slate-400">
                Pick a category that interests you and put your knowledge to the test.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => {
                const Icon = category.icon;

                return (
                  <a
                    href="/quiz"
                    key={category.name}
                    className="group rounded-3xl border border-white/10 bg-slate-900 p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-500/50 hover:bg-slate-800"
                  >
                    <div className={`inline-flex rounded-2xl p-4 ${category.color}`}>
                      <Icon size={27} />
                    </div>

                    <h3 className="mt-6 text-xl font-bold">{category.name}</h3>
                    <p className="mt-3 min-h-12 leading-6 text-slate-400">
                      {category.description}
                    </p>

                    <div className="mt-7 flex items-center justify-between">
                      <span className="text-sm text-slate-500">{category.questions}</span>
                      <span className="flex items-center gap-2 font-semibold text-violet-400">
                        Play Now <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="font-bold uppercase tracking-[0.2em] text-violet-400">Why QuizMaster?</p>
              <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
                Learning Made Exciting
              </h2>
              <p className="mt-5 leading-7 text-slate-400">
                Everything you need for an engaging and rewarding quiz experience.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="rounded-3xl border border-white/10 bg-slate-900 p-7 transition hover:-translate-y-1 hover:border-violet-500/40">
                    <div className="inline-flex rounded-2xl bg-violet-500/10 p-4 text-violet-400">
                      <Icon size={27} />
                    </div>
                    <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
                    <p className="mt-3 leading-7 text-slate-400">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT / CTA */}
        <section id="about" className="px-6 pb-24">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-violet-700 to-indigo-700 px-8 py-16 text-center md:px-16 md:py-20">
            <h2 className="text-4xl font-black md:text-5xl">
              Are You Ready to Challenge Yourself?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl leading-8 text-violet-100">
              Every question is an opportunity to learn something new.
              Start your journey with QuizMaster today.
            </p>
            <a
              href="/quiz"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-violet-700 transition hover:-translate-y-1 hover:bg-violet-50"
            >
              Start Your First Quiz <ArrowRight size={20} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
