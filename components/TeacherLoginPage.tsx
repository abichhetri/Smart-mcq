import React, { useState } from 'react';

interface TeacherLoginPageProps {
  onLoginSuccess: () => void;
  onLoginFailure: () => void;
  onBack: () => void;
}

const TeacherLoginPage: React.FC<TeacherLoginPageProps> = ({ onLoginSuccess, onLoginFailure, onBack }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (username === 'chiyapati66' && password === '9865729566') {
      onLoginSuccess();
    } else {
      onLoginFailure();
    }
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-4">
      <div className="w-full max-w-sm p-8 space-y-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl animate-fade-in-up" style={{ opacity: 0 }}>
        <h2 className="text-3xl font-bold text-center text-blue-800">
          Teacher Login
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          
          <div className="form-group animate-fade-in-up animation-delay-300" style={{ opacity: 0 }}>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
            <input 
              type="text" 
              id="username" 
              name="username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
              className="w-full px-4 py-2 mt-1 text-gray-900 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300"
            />
          </div>

          <div className="form-group animate-fade-in-up animation-delay-400" style={{ opacity: 0 }}>
            <label htmlFor="password" a-label="block text-sm font-medium text-gray-700">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
              className="w-full px-4 py-2 mt-1 text-gray-900 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300"
            />
          </div>

          <div className="pt-4 animate-fade-in-up animation-delay-600" style={{ opacity: 0 }}>
             <button type="submit" className="w-full py-3 px-4 font-semibold text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
              Log In
            </button>
          </div>
          <div className="text-center animate-fade-in-up animation-delay-700" style={{ opacity: 0 }}>
            <button type="button" onClick={onBack} className="text-sm text-gray-600 hover:text-blue-700 hover:underline transition-all duration-300">
                Back to Role Selection
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeacherLoginPage;