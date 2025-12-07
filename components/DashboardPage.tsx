import React from 'react';
import { User } from '../App';

interface StudentDashboardPageProps {
  user: User;
  onLogout: () => void;
}

const StudentDashboardPage: React.FC<StudentDashboardPageProps> = ({ user, onLogout }) => {
  const welcomeMessage = `Welcome, ${user.name}!`;

  return (
    <div className="relative z-10 flex flex-col items-center text-center p-8">
      <div className="w-full max-w-md p-8 space-y-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl animate-fade-in-up" style={{ opacity: 0 }}>
        <h1 className="text-4xl font-bold text-blue-800 animate-fade-in-up" style={{ opacity: 0 }}>
          {welcomeMessage}
        </h1>
        <p className="text-lg text-gray-600 animate-fade-in-up animation-delay-300" style={{ opacity: 0 }}>
          You are now logged in as a student.
        </p>
         <p className="text-md text-gray-500 animate-fade-in-up animation-delay-400" style={{ opacity: 0 }}>
          Ready to learn, practice, and excel?
        </p>
        <div className="pt-4 animate-fade-in-up animation-delay-600" style={{ opacity: 0 }}>
          <button
            onClick={onLogout}
            className="w-full py-3 px-4 font-semibold text-white bg-red-500 rounded-full shadow-lg hover:bg-red-600 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboardPage;