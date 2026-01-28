import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { squares, cubes, power4, sumOfSingleDigits } from "../Utils/tests";

interface Question {
  question: string;
  answer: number;
}

const questionGenerators: Record<string, () => Question> = {
  squares,
  cubes,
  power4,
  sumOfSingleDigits,
};

const Test = () => {
  const { topicName } = useParams<{ topicName: string }>();
  const generator = questionGenerators[topicName || "squares"] || squares;

  const generateQuestions = () => Array.from({ length: 10 }, () => generator());

  const [questions, setQuestions] = useState<Question[]>(generateQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>(Array(10).fill(""));
  const [timeLeft, setTimeLeft] = useState(10);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (showResults) return;
    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, showResults]);

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setTimeLeft(10);
    } else {
      calculateScore();
      setShowResults(true);
    }
  }, [currentIndex, questions.length]);

  const handleAnswer = (value: string) => {
    const updated = [...userAnswers];
    updated[currentIndex] = value;
    setUserAnswers(updated);
  };

  const calculateScore = () => {
    let count = 0;
    questions.forEach((q, i) => {
      if (parseInt(userAnswers[i]) === q.answer) count++;
    });
    setScore(count);
  };

  const handleReset = () => {
    setQuestions(generateQuestions());
    setUserAnswers(Array(10).fill(""));
    setCurrentIndex(0);
    setTimeLeft(10);
    setShowResults(false);
    setScore(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !showResults) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, showResults]);

  return (
    <div className="min-h-screen w-full bg-container text-text px-4 py-6 sm:py-10 flex justify-center">
      <div className="w-full max-w-3xl flex flex-col items-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 capitalize text-center">
          {topicName} Test
        </h1>

        {!showResults ? (
          <div className="bg-card w-full max-w-md border border-text-muted/20 p-5 sm:p-8 rounded-2xl shadow-lg text-center">
            <h2 className="text-lg sm:text-xl font-semibold mb-3">
              Question {currentIndex + 1} of {questions.length}
            </h2>

            <p className="text-base sm:text-lg font-medium mb-5">
              {currentQuestion.question}
            </p>

            <input
              type="number"
              inputMode="numeric"
              className="w-full p-3 rounded-lg text-text-muted text-center text-base sm:text-lg
                         border border-text-muted/20 focus:ring-2 focus:ring-text-muted/40 outline-none"
              placeholder="Enter your answer"
              value={userAnswers[currentIndex]}
              onChange={(e) => handleAnswer(e.target.value)}
            />

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-base sm:text-lg font-semibold">
              <p className="text-blue-500">⏳ {timeLeft}s left</p>
              <button
                onClick={handleNext}
                className="w-full sm:w-auto px-6 py-2 bg-button border border-text-muted/20 rounded-lg
                           hover:bg-button/70 transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              🎯 Your Score: {score} / {questions.length}
            </h2>

            <div className="space-y-3 text-left max-h-[60vh] overflow-y-auto pr-1">
              {questions.map((q, i) => (
                <div
                  key={i}
                  className="bg-card/70 p-4 rounded-lg shadow flex flex-col sm:flex-row sm:justify-between gap-2"
                >
                  <p className="font-medium">
                    {i + 1}. {q.question}
                  </p>
                  <p
                    className={`font-semibold ${
                      parseInt(userAnswers[i]) === q.answer
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {parseInt(userAnswers[i]) === q.answer
                      ? "✅ Correct"
                      : `❌ (${userAnswers[i] || "No answer"}, Ans: ${
                          q.answer
                        })`}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={handleReset}
              className="mt-8 px-6 py-3 bg-button border border-text-muted/20 rounded-xl font-semibold
                         hover:bg-button/70 transition-colors"
            >
              Restart Test
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Test;
