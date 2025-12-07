import React from 'react';
import { NewUser } from '../App';

interface SignUpPageProps {
  onBack: () => void;
  onSignUpComplete: (user: NewUser) => void;
}

const SignUpPage: React.FC<SignUpPageProps> = ({ onBack, onSignUpComplete }) => {

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const user: NewUser = {
      name: formData.get('name') as string,
      school: formData.get('school') as string,
      class: formData.get('class') as string,
      sex: formData.get('sex') as string,
      address: formData.get('address') as string,
    };
    onSignUpComplete(user);
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl animate-fade-in-up" style={{ opacity: 0 }}>
        <h2 className="text-3xl font-bold text-center text-blue-800">
          Create Your Account
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          
          <div className="form-group animate-fade-in-up animation-delay-300" style={{ opacity: 0 }}>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" id="name" name="name" required className="w-full px-4 py-2 mt-1 text-gray-900 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300"/>
          </div>

          <div className="form-group animate-fade-in-up animation-delay-400" style={{ opacity: 0 }}>
            <label htmlFor="school" className="block text-sm font-medium text-gray-700">School</label>
            <input type="text" id="school" name="school" required className="w-full px-4 py-2 mt-1 text-gray-900 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300"/>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:space-x-4">
            <div className="w-full sm:w-1/2 form-group animate-fade-in-up animation-delay-500" style={{ opacity: 0 }}>
              <label htmlFor="class" className="block text-sm font-medium text-gray-700">Class</label>
              <input type="text" id="class" name="class" required className="w-full px-4 py-2 mt-1 text-gray-900 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300"/>
            </div>
             <div className="w-full sm:w-1/2 mt-4 sm:mt-0 form-group animate-fade-in-up animation-delay-600" style={{ opacity: 0 }}>
                <label htmlFor="sex" className="block text-sm font-medium text-gray-700">Sex</label>
                <select id="sex" name="sex" required defaultValue="" className="w-full px-4 py-2 mt-1 text-gray-900 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300 h-[42px]">
                    <option value="" disabled>Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
            </div>
          </div>

          <div className="form-group animate-fade-in-up animation-delay-700" style={{ opacity: 0 }}>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
            <textarea id="address" name="address" rows={2} required className="w-full px-4 py-2 mt-1 text-gray-900 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300"></textarea>
          </div>

          <div className="pt-4 animate-fade-in-up animation-delay-800" style={{ opacity: 0 }}>
             <button type="submit" className="w-full py-3 px-4 font-semibold text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
              Complete Sign Up
            </button>
          </div>
          <div className="text-center animate-fade-in-up animation-delay-900" style={{ opacity: 0 }}>
            <button type="button" onClick={onBack} className="text-sm text-gray-600 hover:text-blue-700 hover:underline transition-all duration-300">
                Go Back
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;