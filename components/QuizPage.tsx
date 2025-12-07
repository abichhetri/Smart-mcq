import React, { useState } from 'react';
import { User } from '../App';
import { Quiz, TestResult } from '../mockData';
import LatexRenderer from './LatexRenderer';

interface QuizPageProps {
  quiz: Quiz;
  user: User;
  onComplete: (result: Omit<TestResult, 'id' | 'userId' | 'userName'>) => void;
}

const QuizPage: React.FC<QuizPageProps> = ({ quiz, user, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    Array(quiz.questions.length).fill(null)
  );
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = quiz.questions[currentQuestionIndex];

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleFinish = () => {
    let correctCount = 0;
    quiz.questions.forEach((q, index) => {
      if (q.correctAnswerIndex === selectedAnswers[index]) {
        correctCount++;
      }
    });
    const calculatedScore = Math.round((correctCount / quiz.questions.length) * 100);
    setScore(calculatedScore);
    setIsFinished(true);

    onComplete({
      testName: quiz.title,
      score: calculatedScore,
      date: new Date().toISOString(),
    });
  };

  if (isFinished) {
    return (
       <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-4">
        <div className="w-full max-w-lg p-8 space-y-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl text-center animate-fade-in-up">
            <h2 className="text-3xl font-bold text-blue-800">Quiz Completed!</h2>
            <p className="text-lg text-gray-700">You scored:</p>
            <p className="text-6xl font-bold text-blue-600 drop-shadow-lg">{score}%</p>
            <p className="text-gray-600">Well done, {user.name}! Your result has been saved.</p>
            <button
                onClick={() => onComplete({ testName: quiz.title, score, date: new Date().toISOString() })}
                className="w-full mt-4 py-3 px-4 font-semibold text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all"
            >
                Back to Dashboard
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 w-full h-full p-4 md:p-8 flex flex-col items-center justify-center animate-fade-in-up">
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-blue-800">{quiz.title}</h2>
          <p className="text-gray-600">
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </p>
        </div>
        <div className="py-4 border-t border-b border-blue-200">
            <div className="text-lg font-semibold text-gray-800">
                <LatexRenderer content={currentQuestion.question} />
            </div>
            <div className="mt-4 space-y-3">
                {currentQuestion.options.map((option, index) => (
                    <label key={index} className={`flex items-center p-3 rounded-lg border-2 transition-all cursor-pointer ${selectedAnswers[currentQuestionIndex] === index ? 'bg-blue-100 border-blue-500' : 'bg-white/70 border-gray-200 hover:border-blue-300'}`}>
                        <input
                            type="radio"
                            name={`question-${currentQuestionIndex}`}
                            checked={selectedAnswers[currentQuestionIndex] === index}
                            onChange={() => handleSelectAnswer(index)}
                            className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <span className="ml-3 text-gray-700">
                           <LatexRenderer content={option} />
                        </span>
                    </label>
                ))}
            </div>
        </div>

        <div className="mt-6 flex justify-between items-center">
            {/* Placeholder for potential back button */}
            <div></div> 
            {currentQuestionIndex < quiz.questions.length - 1 ? (
                <button
                    onClick={handleNext}
                    disabled={selectedAnswers[currentQuestionIndex] === null}
                    className="py-2 px-8 font-semibold text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all disabled:bg-gray-400 disabled:transform-none"
                >
                    Next
                </button>
            ) : (
                <button
                    onClick={handleFinish}
                    disabled={selectedAnswers[currentQuestionIndex] === null}
                    className="py-2 px-8 font-semibold text-white bg-green-600 rounded-full shadow-lg hover:bg-green-700 transform hover:-translate-y-1 transition-all disabled:bg-gray-400 disabled:transform-none"
                >
                    Finish
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default QuizPage;