
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Clock3,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Trophy,
  Brain,
  ArrowLeft,
} from "lucide-react";

import { useQuiz } from "../context/QuizContext";

const QUESTION_TIME = 30;

function Quiz() {
  const navigate = useNavigate();

  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
    score,
    selectedAnswer,
    hasAnswered,
    status,
    answerQuestion,
    nextQuestion,
    startQuiz,
  } = useQuiz();

  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);

  // Automatically start the quiz when the user visits this page.
  useEffect(() => {
    if (status === "idle") {
      startQuiz();
    }
  }, [status, startQuiz]);

  // Navigate to results when all questions are completed.
  useEffect(() => {
    if (status === "completed") {
      navigate("/results");
    }
  }, [status, navigate]);

  // Countdown timer for each question.
  useEffect(() => {
    if (status !== "active" || hasAnswered) {
      return;
    }

    setTimeLeft(QUESTION_TIME);

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => {
        if (previousTime <= 1) {
          clearInterval(timer);
          answerQuestion("__TIME_EXPIRED__");
          return 0;
        }

        return previousTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, status, hasAnswered]);

  // Wait while the quiz is being initialized.
  if (!currentQuestion || status !== "active") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <Brain className="mx-auto mb-4 animate-pulse text-violet-400" size={45} />
          <p className="text-slate-400">Preparing your quiz...</p>
        </div>
      </div>
    );
  }

  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  const handleAnswer = (answer) => {
    if (!hasAnswered) {
      answerQuestion(answer);
    }
  };

  const handleNext = () => {
    nextQuestion();
  };

  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-8 text-white md:px-8">

      {/* HEADER */}
      <div className="mx-auto flex max-w-5xl items-center justify-between">

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={19} />
          Exit Quiz
        </button>

        <div className="flex items-center gap-2">
          <Brain className="text-violet-400" size={26} />

          <span className="text-xl font-extrabold">
            Quiz<span className="text-violet-400">Master</span>
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 text-yellow-400">
          <Trophy size={17} />
          <span className="font-bold">{score} pts</span>
        </div>

      </div>

      {/* MAIN QUIZ */}
      <div className="mx-auto mt-12 max-w-3xl">

        {/* PROGRESS CARD */}
        <div className="mb-8 rounded-3xl border border-white/10 bg-slate-900 p-6">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="text-sm text-slate-400">
                YOUR PROGRESS
              </p>

              <h2 className="mt-1 text-xl font-bold">
                Question {currentIndex + 1} of {totalQuestions}
              </h2>
            </div>

            <div
              className={`flex items-center gap-2 rounded-full px-4 py-2 font-bold ${
                timeLeft <= 10
                  ? "bg-red-500/10 text-red-400"
                  : "bg-violet-500/10 text-violet-400"
              }`}
            >
              <Clock3 size={19} />

              00:{String(timeLeft).padStart(2, "0")}
            </div>

          </div>

          <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex justify-between text-xs text-slate-500">
            <span>Quiz progress</span>
            <span>{Math.round(progress)}% completed</span>
          </div>

        </div>

        {/* QUESTION CARD */}
        <div className="rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl md:p-10">

          <div className="inline-flex rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-400">
            {currentQuestion.category}
          </div>

          <h1 className="mt-7 text-2xl font-extrabold leading-relaxed md:text-3xl">
            {currentQuestion.question}
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Select the correct answer below.
          </p>

          {/* ANSWER OPTIONS */}
          <div className="mt-8 space-y-4">

            {currentQuestion.options.map((option, index) => {

              const isSelected = selectedAnswer === option;
              const isOptionCorrect = option === currentQuestion.correctAnswer;

              let optionStyle =
                "border-white/10 bg-slate-950 hover:border-violet-500/60 hover:bg-violet-500/5";

              if (hasAnswered && isOptionCorrect) {
                optionStyle =
                  "border-emerald-500 bg-emerald-500/10 text-emerald-300";
              } else if (hasAnswered && isSelected && !isOptionCorrect) {
                optionStyle =
                  "border-red-500 bg-red-500/10 text-red-300";
              }

              return (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  disabled={hasAnswered}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-5 text-left transition disabled:cursor-default ${optionStyle}`}
                >

                  <div className="flex items-center gap-4">

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-sm font-bold text-slate-400">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="font-semibold">
                      {option}
                    </span>

                  </div>

                  {hasAnswered && isOptionCorrect && (
                    <CheckCircle2 className="shrink-0 text-emerald-400" />
                  )}

                  {hasAnswered && isSelected && !isOptionCorrect && (
                    <XCircle className="shrink-0 text-red-400" />
                  )}

                </button>
              );
            })}

          </div>

          {/* ANSWER FEEDBACK */}
          {hasAnswered && (

            <div
              className={`mt-7 rounded-2xl border p-5 ${
                isCorrect
                  ? "border-emerald-500/20 bg-emerald-500/10"
                  : "border-red-500/20 bg-red-500/10"
              }`}
            >

              <div className="flex items-center gap-2 font-bold">

                {isCorrect ? (
                  <>
                    <CheckCircle2 className="text-emerald-400" />
                    <span className="text-emerald-400">
                      Correct Answer!
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="text-red-400" />

                    <span className="text-red-400">
                      {selectedAnswer === "__TIME_EXPIRED__"
                        ? "Time is up!"
                        : "Incorrect Answer!"}
                    </span>
                  </>
                )}

              </div>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                {currentQuestion.explanation}
              </p>

            </div>
          )}

          {/* NEXT BUTTON */}
          <div className="mt-9 flex justify-end">

            <button
              onClick={handleNext}
              disabled={!hasAnswered}
              className="flex items-center gap-3 rounded-full bg-violet-600 px-8 py-4 font-bold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
            >

              {currentIndex === totalQuestions - 1
                ? "View Results"
                : "Next Question"}

              <ChevronRight size={20} />

            </button>

          </div>

        </div>

        <p className="mt-6 text-center text-sm text-slate-600">
          Stay focused. Every question is an opportunity to learn.
        </p>

      </div>

    </main>
  );
}

export default Quiz;
