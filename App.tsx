import React, { useState, useEffect } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import SignUpButton from './components/GoogleLoginButton';
import SignUpPage from './components/SignUpPage';
import StudentDashboardPage from './components/StudentDashboardPage';
import RoleSelectionPage from './components/RoleSelectionPage';
import TeacherLoginPage from './components/TeacherLoginPage';
import IncorrectCredentialsPage from './components/IncorrectCredentialsPage';
import AdminDashboardPage from './components/AdminDashboardPage';
import QuizPage from './components/QuizPage';
import { mockUsers, mockTestResults, mockQuizzes } from './mockData';
import type { TestResult, Quiz } from './mockData';

export interface User {
  id: number;
  name: string;
  school: string;
  class: string;
  sex: string;
  address: string;
  role?: 'teacher' | 'student';
  lastActivity: string;
}

export type NewUser = Omit<User, 'id' | 'lastActivity' | 'role'>;

type Page = 'landing' | 'signup' | 'roleSelection' | 'teacherLogin' | 'incorrectLogin' | 'dashboard';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userData, setUserData] = useState<User | null>(null);
  
  // State for quizzes and results
  const [quizzes, setQuizzes] = useState<Quiz[]>(mockQuizzes);
  const [testResults, setTestResults] = useState<TestResult[]>(mockTestResults);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);

  useEffect(() => {
    try {
      const storedUserData = localStorage.getItem('smartMCQUser');
      if (storedUserData) {
        const user: User = JSON.parse(storedUserData);
        setUserData(user);
        if (user.role) {
          setCurrentPage('dashboard');
        } else {
          setCurrentPage('roleSelection');
        }
      }
    } catch (error) {
      console.error("Failed to parse user data from localStorage", error);
      localStorage.removeItem('smartMCQUser');
    }
  }, []);

  const handleNavigateToSignUp = () => setCurrentPage('signup');
  const handleNavigateToLanding = () => setCurrentPage('landing');

  const handleSignUpComplete = (newUser: NewUser) => {
     const userWithId: User = { ...newUser, id: Date.now(), lastActivity: new Date().toISOString() };
    setUserData(userWithId);
    setCurrentPage('roleSelection');
  };
  
  const handleStudentRoleSelected = () => {
    if (userData) {
      const updatedUser = { ...userData, role: 'student' as const };
      try {
        localStorage.setItem('smartMCQUser', JSON.stringify(updatedUser));
        setUserData(updatedUser);
        setCurrentPage('dashboard');
      } catch (error) {
        console.error("Failed to save user data to localStorage", error);
      }
    }
  };

  const handleNavigateToTeacherLogin = () => setCurrentPage('teacherLogin');

  const handleTeacherLoginSuccess = () => {
      const teacherUser: User = {
        id: 0, name: 'Admin', school: 'SmartMCQ HQ', class: 'Faculty',
        sex: 'N/A', address: 'N/A', role: 'teacher', lastActivity: new Date().toISOString(),
      };
      localStorage.setItem('smartMCQUser', JSON.stringify(teacherUser));
      setUserData(teacherUser);
      setCurrentPage('dashboard');
  };
  
  const handleTeacherLoginFailure = () => setCurrentPage('incorrectLogin');

  const handleNavigateToRoleSelection = () => {
    if (userData && !userData.role) setCurrentPage('roleSelection');
    else setCurrentPage('landing');
  };

  const handleLogout = () => {
    localStorage.removeItem('smartMCQUser');
    setUserData(null);
    setActiveQuiz(null);
    setCurrentPage('landing');
  };
  
  const handlePublishQuiz = (newQuiz: Quiz) => {
    setQuizzes(prevQuizzes => [...prevQuizzes, newQuiz]);
  };

  const handleStartQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
  };

  const handleQuizComplete = (result: Omit<TestResult, 'id' | 'userId' | 'userName'>) => {
    if(userData) {
      const newResult: TestResult = {
        ...result,
        id: Date.now(),
        userId: userData.id,
        userName: userData.name,
      };
      setTestResults(prevResults => [newResult, ...prevResults]);
    }
    setActiveQuiz(null); // Return to dashboard
  };


  const renderDashboard = () => {
    if (!userData) return null;

    if (userData.role === 'teacher') {
      return <AdminDashboardPage 
        user={userData} 
        onLogout={handleLogout} 
        users={mockUsers} 
        testResults={testResults}
        initialQuizzes={quizzes}
        onPublishQuiz={handlePublishQuiz}
      />;
    }

    if (userData.role === 'student') {
      if (activeQuiz) {
        return <QuizPage 
          quiz={activeQuiz} 
          user={userData}
          onComplete={handleQuizComplete} 
        />;
      }
      return <StudentDashboardPage 
        user={userData} 
        onLogout={handleLogout} 
        quizzes={quizzes}
        onStartQuiz={handleStartQuiz}
      />;
    }

    return null;
  }

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-gradient-to-br from-blue-100 via-white to-yellow-100 flex items-center justify-center font-sans">
      <AnimatedBackground />

      {currentPage === 'landing' && (
        <div className="relative z-10 flex flex-col items-center text-center p-8">
          <h1 className="text-6xl md:text-8xl font-bold text-blue-800 drop-shadow-lg animate-fade-in-up" style={{ opacity: 0 }}>SmartMCQ</h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-600 animate-fade-in-up animation-delay-300" style={{ opacity: 0 }}>Learn, Practice & Excel</p>
          <div className="mt-12 animate-fade-in-up animation-delay-600" style={{ opacity: 0 }}>
            <SignUpButton onClick={handleNavigateToSignUp} />
          </div>
        </div>
      )}

      {currentPage === 'signup' && <SignUpPage onBack={handleNavigateToLanding} onSignUpComplete={handleSignUpComplete} />}
      {currentPage === 'roleSelection' && userData && <RoleSelectionPage userName={userData.name} onStudentSelect={handleStudentRoleSelected} onTeacherSelect={handleNavigateToTeacherLogin} />}
      {currentPage === 'teacherLogin' && <TeacherLoginPage onLoginSuccess={handleTeacherLoginSuccess} onLoginFailure={handleTeacherLoginFailure} onBack={() => setCurrentPage('roleSelection')} />}
      {currentPage === 'incorrectLogin' && <IncorrectCredentialsPage onBack={handleNavigateToTeacherLogin} />}
      {currentPage === 'dashboard' && renderDashboard()}
    </main>
  );
};

export default App;