
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Trophy,
  Target,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Home,
  Brain,
  Award,
} from "lucide-react";

import { useQuiz } from "../context/QuizContext";

function Results() {
  const navigate = useNavigate();

  const {
    questions,
    score,
    answers,
    totalQuestions,
    restartQuiz,
    status,
  } = useQuiz();

  useEffect(() => {
    if (status !== "completed") {
      navigate("/");
    }
  }, [status, navigate]);

  if (status !== "completed") {
    return null;
  }

  const percentage = Math.round((score / totalQuestions) * 100);

  const getPerformance = () => {
    if (percentage >= 80) {
      return {
        title: "Excellent Work!",
        message: "Outstanding performance! You've demonstrated excellent knowledge.",
        icon: "🏆",
      };
    }

    if (percentage >= 60) {
      return {
        title: "Great Job!",
        message: "Well done! You have a good understanding of the topics.",
        icon: "🌟",
      };
    }

    if (percentage >= 40) {
      return {
        title: "Good Effort!",
        message: "You're making progress. Keep practising to improve your score.",
        icon: "💪",
      };
    }

    return {
      title: "Keep Learning!",
      message: "Every attempt makes you better. Don't give up!",
      icon: "📚",
    };
  };

  const performance = getPerformance();

  const handleRestart = () => {
    restartQuiz();
    navigate("/quiz");
  };

  const handleHome = () => {
    navigate("/");
  };

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">

        <div className="mb-10 flex items-center justify-center gap-2">
          <Brain className="text-violet-400" size={30} />
          <span className="text-2xl font-extrabold">
            Quiz<span className="text-violet-400">Master</span>
          </span>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900 p-7 text-center shadow-2xl md:p-12">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-violet-500/10 text-5xl">
            {performance.icon}
          </div>

          <p className="mt-7 text-sm font-bold uppercase tracking-[0.25em] text-violet-400">
            Quiz Completed
          </p>

          <h1 className="mt-3 text-3xl font-extrabold md:text-5xl">
            {performance.title}
          </h1>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            {performance.message}
          </p>

          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-violet-500/20 bg-violet-500/5 p-8">
            <Trophy className="mx-auto text-yellow-400" size={38} />

            <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-slate-400">
              Your Final Score
            </p>

            <div className="mt-3 text-6xl font-black text-white">
              {score}
              <span className="text-3xl text-slate-500">
                /{totalQuestions}
              </span>
            </div>

            <div className="mt-5 text-3xl font-extrabold text-violet-400">
              {percentage}%
            </div>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-1000"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
              <CheckCircle2 className="mx-auto text-emerald-400" size={30} />
              <p className="mt-3 text-3xl font-extrabold text-emerald-400">
                {score}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Correct Answers
              </p>
            </div>

            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
              <XCircle className="mx-auto text-red-400" size={30} />
              <p className="mt-3 text-3xl font-extrabold text-red-400">
                {totalQuestions - score}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Incorrect Answers
              </p>
            </div>

          </div>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <button
              onClick={handleRestart}
              className="flex items-center justify-center gap-2 rounded-full bg-violet-600 px-8 py-4 font-bold transition hover:bg-violet-500"
            >
              <RotateCcw size={19} />
              Restart Quiz
            </button>

            <button
              onClick={handleHome}
              className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 font-bold transition hover:bg-white/10"
            >
              <Home size={19} />
              Back to Home
            </button>
          </div>

        </div>

        <div className="mt-10">
          <div className="mb-5 flex items-center gap-2">
            <Target className="text-violet-400" size={22} />
            <h2 className="text-xl font-bold">Answer Review</h2>
          </div>

          <div className="space-y-4">
            {questions.map((question, index) => {
              const userAnswer = answers[index];
              const isCorrect = userAnswer === question.correctAnswer;

              return (
                <div
                  key={question.id}
                  className="rounded-2xl border border-white/10 bg-slate-900 p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                        Question {index + 1} · {question.category}
                      </p>

                      <h3 className="mt-3 font-bold leading-7">
                        {question.question}
                      </h3>
                    </div>

                    {isCorrect ? (
                      <CheckCircle2 className="shrink-0 text-emerald-400" />
                    ) : (
                      <XCircle className="shrink-0 text-red-400" />
                    )}
                  </div>

                  <div className="mt-5 space-y-2 text-sm">
                    <p className="text-slate-400">
                      Your answer:{" "}
                      <span className={isCorrect ? "text-emerald-400" : "text-red-400"}>
                        {userAnswer === "__TIME_EXPIRED__"
                          ? "Time expired"
                          : userAnswer || "Not answered"}
                      </span>
                    </p>

                    {!isCorrect && (
                      <p className="text-slate-400">
                        Correct answer:{" "}
                        <span className="font-semibold text-emerald-400">
                          {question.correctAnswer}
                        </span>
                      </p>
                    )}

                    <p className="pt-2 leading-6 text-slate-500">
                      {question.explanation}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-slate-600">
          Keep learning. Keep challenging yourself.
        </p>

      </div>
    </main>
  );
}

export default Results;
