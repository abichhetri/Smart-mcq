import React from 'react';

interface RoleSelectionPageProps {
  userName: string;
  onStudentSelect: () => void;
  onTeacherSelect: () => void;
}

const TeacherIcon = () => (
  <svg className="w-20 h-20 text-blue-500 mb-4 transition-colors duration-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-3.07a3.996 3.996 0 00-1.07-2.828M15 15.93V21m-9-6a6 6 0 0112 0v1m-6-6v-1.293a1 1 0 01.293-.707l1-1a1 1 0 011.414 0l1 1A1 1 0 0115 9.707V15m-6-6v3.293a1 1 0 00.293.707l1 1a1 1 0 001.414 0l1-1A1 1 0 0015 12.293V9m-3 3v-3m0 0a4 4 0 110-5.292M12 4.354V9"></path>
  </svg>
);

const StudentIcon = () => (
  <svg className="w-20 h-20 text-blue-500 mb-4 transition-colors duration-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l9-5-9-5-9 5 9 5z"></path>
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l9-5-9-5-9 5 9 5z" opacity="0.4"></path>
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" opacity="0.4"></path>
</svg>
);


const RoleSelectionPage: React.FC<RoleSelectionPageProps> = ({ userName, onStudentSelect, onTeacherSelect }) => {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-4">
      <div className="w-full max-w-2xl p-8 space-y-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl animate-fade-in-up" style={{ opacity: 0 }}>
        <div className="text-center">
            <h2 className="text-3xl font-bold text-blue-800">
                Welcome, {userName}!
            </h2>
            <p className="mt-2 text-lg text-gray-600 animate-fade-in-up animation-delay-300" style={{ opacity: 0 }}>
                Please select your role to continue.
            </p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          {/* Teacher Card */}
          <div className="w-full md:w-1/2 animate-fade-in-up animation-delay-400" style={{ opacity: 0 }}>
            <button
              onClick={onTeacherSelect}
              className="group w-full p-8 flex flex-col items-center justify-center bg-white/60 rounded-2xl border-2 border-transparent hover:border-blue-500 hover:bg-blue-600 transition-all duration-300 ease-in-out transform hover:-translate-y-2 shadow-lg hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              <TeacherIcon />
              <span className="text-2xl font-bold text-gray-700 group-hover:text-white transition-colors duration-300">I am a Teacher</span>
            </button>
          </div>

          {/* Student Card */}
          <div className="w-full md:w-1/2 animate-fade-in-up animation-delay-600" style={{ opacity: 0 }}>
            <button
              onClick={onStudentSelect}
              className="group w-full p-8 flex flex-col items-center justify-center bg-white/60 rounded-2xl border-2 border-transparent hover:border-blue-500 hover:bg-blue-600 transition-all duration-300 ease-in-out transform hover:-translate-y-2 shadow-lg hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              <StudentIcon />
              <span className="text-2xl font-bold text-gray-700 group-hover:text-white transition-colors duration-300">I am a Student</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelectionPage;