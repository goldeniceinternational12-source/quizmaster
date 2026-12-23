
import { createContext, useContext, useReducer } from "react";
import questions from "../data/questions";

const QuizContext = createContext(null);

const initialState = {
  currentIndex: 0,
  score: 0,
  answers: {},
  status: "idle",
};

function quizReducer(state, action) {
  switch (action.type) {
    case "START":
      return {
        currentIndex: 0,
        score: 0,
        answers: {},
        status: "active",
      };

    case "ANSWER": {
      if (state.status !== "active") return state;

      if (Object.prototype.hasOwnProperty.call(state.answers, state.currentIndex)) {
        return state;
      }

      const currentQuestion = questions[state.currentIndex];
      const isCorrect = action.answer === currentQuestion.correctAnswer;

      return {
        ...state,
        score: isCorrect ? state.score + 1 : state.score,
        answers: {
          ...state.answers,
          [state.currentIndex]: action.answer,
        },
      };
    }

    case "NEXT":
      if (state.status !== "active") return state;

      if (
        !Object.prototype.hasOwnProperty.call(
          state.answers,
          state.currentIndex
        )
      ) {
        return state;
      }

      if (state.currentIndex === questions.length - 1) {
        return {
          ...state,
          status: "completed",
        };
      }

      return {
        ...state,
        currentIndex: state.currentIndex + 1,
      };

    case "RESTART":
      return {
        ...initialState,
        status: "active",
      };

    default:
      return state;
  }
}

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  const currentQuestion = questions[state.currentIndex];

  const selectedAnswer = Object.prototype.hasOwnProperty.call(
    state.answers,
    state.currentIndex
  )
    ? state.answers[state.currentIndex]
    : undefined;

  const hasAnswered = selectedAnswer !== undefined;

  const answerQuestion = (answer) => {
    dispatch({
      type: "ANSWER",
      answer,
    });
  };

  const nextQuestion = () => {
    dispatch({ type: "NEXT" });
  };

  const startQuiz = () => {
    dispatch({ type: "START" });
  };

  const restartQuiz = () => {
    dispatch({ type: "RESTART" });
  };

  const value = {
    questions,
    currentQuestion,
    currentIndex: state.currentIndex,
    totalQuestions: questions.length,
    score: state.score,
    answers: state.answers,
    selectedAnswer,
    hasAnswered,
    status: state.status,
    answerQuestion,
    nextQuestion,
    startQuiz,
    restartQuiz,
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);

  if (!context) {
    throw new Error("useQuiz must be used inside a QuizProvider");
  }

  return context;
}
