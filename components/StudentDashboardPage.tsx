import React from 'react';
import { User } from '../App';
import { Quiz } from '../mockData';

interface StudentDashboardPageProps {
  user: User;
  onLogout: () => void;
  quizzes: Quiz[];
  onStartQuiz: (quiz: Quiz) => void;
}

const StudentDashboardPage: React.FC<StudentDashboardPageProps> = ({ user, onLogout, quizzes, onStartQuiz }) => {
  return (
    <div className="relative z-10 w-full h-full p-4 md:p-8 flex flex-col items-center justify-center animate-fade-in-up">
      <div className="w-full max-w-4xl h-full flex flex-col">
        {/* Header */}
        <header className="flex-shrink-0 flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm rounded-t-2xl shadow-lg">
          <div>
            <h1 className="text-2xl font-bold text-blue-800">Student Dashboard</h1>
            <p className="text-gray-600">Welcome, {user.name}!</p>
          </div>
          <button
            onClick={onLogout}
            className="py-2 px-4 font-semibold text-white bg-red-500 rounded-full shadow-md hover:bg-red-600 transform hover:-translate-y-0.5 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
          >
            Log Out
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-grow bg-white/50 backdrop-blur-sm rounded-b-2xl shadow-lg p-6 overflow-y-auto">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Available Quizzes</h2>
          {quizzes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quizzes.map((quiz, index) => (
                <div key={quiz.id} className="bg-white/80 p-6 rounded-2xl shadow-lg flex flex-col justify-between animate-fade-in-up" style={{ animationDelay: `${index * 100}ms`}}>
                  <div>
                    <h3 className="text-lg font-bold text-blue-900">{quiz.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{quiz.questions.length} Questions</p>
                     <p className="text-xs text-gray-500 mt-2">Published on: {new Date(quiz.publishDate).toLocaleDateString()}</p>
                  </div>
                  <button
                    onClick={() => onStartQuiz(quiz)}
                    className="mt-4 w-full py-2 px-4 font-semibold text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                  >
                    Start Quiz
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-600">No quizzes available at the moment. Please check back later!</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default StudentDashboardPage;