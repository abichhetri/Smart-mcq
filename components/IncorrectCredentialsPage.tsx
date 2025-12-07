import React from 'react';

interface IncorrectCredentialsPageProps {
  onBack: () => void;
}

const LaughingEmojiIcon = () => (
  <svg className="w-24 h-24 text-red-500 mb-4 animate-jiggle" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    {/* Eyes */}
    <path d="M 10 30 Q 25 45 40 30" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M 60 30 Q 75 45 90 30" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
    {/* Mouth */}
    <path d="M 20 65 Q 50 100 80 65" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
  </svg>
);

const IncorrectCredentialsPage: React.FC<IncorrectCredentialsPageProps> = ({ onBack }) => {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-4">
      <div className="w-full max-w-md p-8 space-y-6 text-center bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl animate-fade-in-up" style={{ opacity: 0 }}>
        
        <div className="flex justify-center animate-fade-in-up animation-delay-300" style={{ opacity: 0 }}>
            <LaughingEmojiIcon />
        </div>

        <h2 className="text-3xl font-bold text-red-600 animate-fade-in-up animation-delay-400" style={{ opacity: 0 }}>
          LOL, You are not a teacher
        </h2>
        
        <p className="text-lg text-gray-600 animate-fade-in-up animation-delay-500" style={{ opacity: 0 }}>
            The credentials you entered are incorrect.
        </p>

        <div className="pt-4 animate-fade-in-up animation-delay-700" style={{ opacity: 0 }}>
            <button 
                onClick={onBack} 
                className="w-full py-3 px-4 font-semibold text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
                Try Again
            </button>
        </div>
      </div>
    </div>
  );
};

export default IncorrectCredentialsPage;
