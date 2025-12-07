import React, { useState, useMemo } from 'react';
import { User } from '../App';
import { TestResult, Quiz, MCQ } from '../mockData';
import LatexRenderer from './LatexRenderer';

interface AdminDashboardPageProps {
  user: User;
  onLogout: () => void;
  users: User[];
  testResults: TestResult[];
  initialQuizzes: Quiz[];
  onPublishQuiz: (quiz: Quiz) => void;
}

type Tab = 'overview' | 'users' | 'results' | 'manageQuizzes' | 'createQuiz';
type NewMCQ = Omit<MCQ, 'id'>;

const StatCard = ({ title, value, icon }: { title: string; value: string | number; icon: React.ReactNode }) => (
    <div className="bg-white/80 p-6 rounded-2xl shadow-lg flex items-center space-x-4 animate-fade-in-up">
        <div className="bg-blue-100 p-3 rounded-full">{icon}</div>
        <div>
            <p className="text-gray-600 text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold text-blue-800">{value}</p>
        </div>
    </div>
);

const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ user, onLogout, users, testResults, initialQuizzes, onPublishQuiz }) => {
    const [activeTab, setActiveTab] = useState<Tab>('overview');
    const [searchTerm, setSearchTerm] = useState('');
    const [quizzes, setQuizzes] = useState<Quiz[]>(initialQuizzes);

    // Form state for creating a new Quiz
    const [quizTitle, setQuizTitle] = useState('');
    const [questions, setQuestions] = useState<NewMCQ[]>([
        { question: '', options: ['', '', '', ''], correctAnswerIndex: null! }
    ]);
    const [formMessage, setFormMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

    const resetForm = () => {
        setQuizTitle('');
        setQuestions([{ question: '', options: ['', '', '', ''], correctAnswerIndex: null! }]);
        setFormMessage(null);
    }

    const handleAddQuestion = () => {
        setQuestions([...questions, { question: '', options: ['', '', '', ''], correctAnswerIndex: null! }]);
    };
    
    const handleRemoveQuestion = (index: number) => {
        if (questions.length > 1) {
            const newQuestions = questions.filter((_, qIndex) => qIndex !== index);
            setQuestions(newQuestions);
        }
    };
    
    const handleQuestionChange = (index: number, field: 'question' | 'option' | 'correct', value: string, optionIndex?: number) => {
        const newQuestions = [...questions];
        const question = newQuestions[index];

        if(field === 'question') question.question = value;
        if(field === 'option' && optionIndex !== undefined) question.options[optionIndex] = value;
        if(field === 'correct') question.correctAnswerIndex = parseInt(value, 10);
        
        setQuestions(newQuestions);
    };

    const handlePublishQuiz = (e: React.FormEvent) => {
        e.preventDefault();
        if (!quizTitle.trim()) {
            setFormMessage({ type: 'error', text: 'Please provide a quiz title.' });
            return;
        }
        for (const q of questions) {
            if (!q.question.trim() || q.options.some(opt => !opt.trim()) || q.correctAnswerIndex === null) {
                setFormMessage({ type: 'error', text: 'Please fill out all fields for every question.' });
                return;
            }
        }

        const newQuiz: Quiz = {
            id: Date.now(),
            title: quizTitle.trim(),
            publishDate: new Date().toISOString(),
            questions: questions.map((q, index) => ({ ...q, id: Date.now() + index })),
        };

        onPublishQuiz(newQuiz);
        setQuizzes(prev => [...prev, newQuiz]);
        setFormMessage({ type: 'success', text: 'Quiz published successfully!' });
        resetForm();
        setTimeout(() => setFormMessage(null), 3000);
    };

    const filteredUsers = useMemo(() => users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase())), [users, searchTerm]);
    const today = new Date(), oneDay = 86400000, oneWeek = 7 * oneDay;
    const usersToday = useMemo(() => users.filter(u => today.getTime() - new Date(u.lastActivity).getTime() < oneDay).length, [users]);
    const usersThisWeek = useMemo(() => users.filter(u => today.getTime() - new Date(u.lastActivity).getTime() < oneWeek).length, [users]);

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard title="Users Active Today" value={usersToday} icon={<UsersIcon />} />
                        <StatCard title="Users Active This Week" value={usersThisWeek} icon={<UsersIcon />} />
                        <StatCard title="Total Students" value={users.length} icon={<UsersIcon />} />
                    </div>
                    <div className="bg-white/80 p-6 rounded-2xl shadow-lg animate-fade-in-up animation-delay-300">
                         <h3 className="text-xl font-bold text-blue-800 mb-4">Recent Test Results</h3>
                         <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead><tr className="border-b border-blue-200">
                                    <th className="p-3">Student</th><th className="p-3">Test</th><th className="p-3">Score</th>
                                </tr></thead>
                                <tbody>{testResults.slice(0, 5).map((r, i) => (
                                    <tr key={r.id} className={`border-b border-blue-100 ${i % 2 === 0 ? 'bg-blue-50/50' : ''}`}>
                                        <td className="p-3">{r.userName}</td><td className="p-3">{r.testName}</td><td className="p-3 font-semibold text-blue-700">{r.score}%</td>
                                    </tr>))}
                                </tbody>
                            </table>
                         </div>
                    </div>
                </div>
            );
            case 'users': return (
                <div className="bg-white/80 p-6 rounded-2xl shadow-lg animate-fade-in-up">
                    <input type="text" placeholder="Search students..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full px-4 py-2 mb-4 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                     <div className="overflow-x-auto"><table className="w-full text-left">
                        <thead><tr className="border-b border-blue-200">
                            <th className="p-3">Name</th><th className="p-3">School</th><th className="p-3">Class</th><th className="p-3">Last Active</th>
                        </tr></thead>
                        <tbody>{filteredUsers.map((u, i) => (
                            <tr key={u.id} className={`border-b border-blue-100 ${i % 2 === 0 ? 'bg-blue-50/50' : ''}`}>
                                <td className="p-3">{u.name}</td><td className="p-3">{u.school}</td><td className="p-3">{u.class}</td><td className="p-3 text-sm">{new Date(u.lastActivity).toLocaleDateString()}</td>
                            </tr>))}
                        </tbody>
                    </table></div>
                </div>
            );
            case 'results': return (
                <div className="bg-white/80 p-6 rounded-2xl shadow-lg animate-fade-in-up">
                    <h3 className="text-xl font-bold text-blue-800 mb-4">All Test Results</h3>
                    <div className="overflow-x-auto"><table className="w-full text-left">
                        <thead><tr className="border-b border-blue-200">
                            <th className="p-3">Student</th><th className="p-3">Test</th><th className="p-3">Score</th><th className="p-3">Date</th>
                        </tr></thead>
                        <tbody>{testResults.map((r, i) => (
                            <tr key={r.id} className={`border-b border-blue-100 ${i % 2 === 0 ? 'bg-blue-50/50' : ''}`}>
                                <td className="p-3">{r.userName}</td><td className="p-3">{r.testName}</td><td className="p-3 font-semibold text-blue-700">{r.score}%</td><td className="p-3 text-sm">{new Date(r.date).toLocaleDateString()}</td>
                            </tr>))}
                        </tbody>
                    </table></div>
                </div>
            );
            case 'manageQuizzes': return (
                <div className="bg-white/80 p-6 rounded-2xl shadow-lg animate-fade-in-up space-y-4">
                    <h3 className="text-xl font-bold text-blue-800">Manage Quizzes</h3>
                    {quizzes.map(quiz => (
                        <details key={quiz.id} className="p-4 bg-blue-50/50 rounded-lg border border-blue-200 group">
                            <summary className="font-semibold text-gray-800 cursor-pointer flex justify-between items-center">
                                <div>{quiz.title} <span className="font-normal text-sm text-gray-500">({quiz.questions.length} questions)</span></div>
                                <span className="text-xs text-gray-500">Published: {new Date(quiz.publishDate).toLocaleDateString()}</span>
                            </summary>
                            <div className="mt-4 space-y-3 pt-3 border-t border-blue-200">
                                {quiz.questions.map((mcq, index) => (
                                    <div key={mcq.id}>
                                        <div className="font-semibold text-gray-800 flex items-start gap-2"><LatexRenderer content={`${index + 1}. ${mcq.question}`} /></div>
                                        <ul className="list-alpha list-inside mt-2 space-y-1 pl-6">{mcq.options.map((option, optIndex) => (
                                            <li key={optIndex} className={`flex items-center gap-2 ${optIndex === mcq.correctAnswerIndex ? 'text-green-700 font-bold' : 'text-gray-700'}`}>
                                                <LatexRenderer content={option} /> {optIndex === mcq.correctAnswerIndex && <span className="text-sm">(Correct)</span>}
                                            </li>))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </details>
                    ))}
                </div>
            );
            case 'createQuiz': return (
                 <div className="bg-white/80 p-6 rounded-2xl shadow-lg animate-fade-in-up">
                    <h3 className="text-xl font-bold text-blue-800 mb-4">Create New Quiz</h3>
                    <form onSubmit={handlePublishQuiz} className="space-y-6">
                        <div>
                            <label htmlFor="quizTitle" className="block text-sm font-medium text-gray-700">Quiz Title</label>
                            <input id="quizTitle" type="text" value={quizTitle} onChange={(e) => setQuizTitle(e.target.value)} className="w-full px-4 py-2 mt-1 text-gray-900 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                        </div>
                        {questions.map((q, qIndex) => (
                            <div key={qIndex} className="p-4 border border-blue-200 rounded-lg space-y-3 relative">
                                <h4 className="font-semibold text-gray-700">Question {qIndex + 1}</h4>
                                {questions.length > 1 && <button type="button" onClick={() => handleRemoveQuestion(qIndex)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">&times;</button>}
                                <textarea placeholder="Enter question text..." value={q.question} onChange={(e) => handleQuestionChange(qIndex, 'question', e.target.value)} rows={2} className="w-full px-4 py-2 mt-1 text-gray-900 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                                <div className="space-y-2">{q.options.map((opt, optIndex) => (
                                    <div key={optIndex} className="flex items-center space-x-3">
                                        <input type="radio" name={`correctAnswer_${qIndex}`} checked={q.correctAnswerIndex === optIndex} onChange={() => handleQuestionChange(qIndex, 'correct', `${optIndex}`)} className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"/>
                                        <input type="text" placeholder={`Option ${optIndex + 1}`} value={opt} onChange={(e) => handleQuestionChange(qIndex, 'option', e.target.value, optIndex)} className="w-full px-4 py-2 text-gray-900 bg-white/60 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                    </div>))}
                                </div>
                            </div>
                        ))}
                        <button type="button" onClick={handleAddQuestion} className="w-full py-2 px-4 font-semibold text-blue-700 bg-blue-100/70 rounded-full hover:bg-blue-200/70 transition-all">Add Another Question</button>
                        <button type="submit" className="w-full py-3 px-4 font-semibold text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all">Publish Quiz</button>
                         {formMessage && <div className={`text-center p-2 rounded-md ${formMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{formMessage.text}</div>}
                    </form>
                </div>
            );
        }
    };

    return (
        <div className="relative z-10 w-full h-full p-4 md:p-8 flex flex-col items-center justify-center animate-fade-in-up">
            <div className="w-full max-w-6xl h-full flex flex-col">
                <header className="flex-shrink-0 flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm rounded-t-2xl shadow-lg">
                    <div><h1 className="text-2xl font-bold text-blue-800">Teacher Dashboard</h1><p className="text-gray-600">Welcome, {user.name}!</p></div>
                    <button onClick={onLogout} className="py-2 px-4 font-semibold text-white bg-red-500 rounded-full shadow-md hover:bg-red-600 transform hover:-translate-y-0.5 transition-all">Log Out</button>
                </header>
                <main className="flex-grow bg-white/50 backdrop-blur-sm rounded-b-2xl shadow-lg flex flex-col md:flex-row overflow-hidden">
                    <nav className="flex-shrink-0 w-full md:w-56 p-4 border-b md:border-b-0 md:border-r border-blue-200/50"><ul className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2">
                        <TabButton label="Overview" isActive={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={<HomeIcon />} />
                        <TabButton label="Users" isActive={activeTab === 'users'} onClick={() => setActiveTab('users')} icon={<UsersIcon />} />
                        <TabButton label="Results" isActive={activeTab === 'results'} onClick={() => setActiveTab('results')} icon={<ChartBarIcon />} />
                        <TabButton label="Manage Quizzes" isActive={activeTab === 'manageQuizzes'} onClick={() => setActiveTab('manageQuizzes')} icon={<ClipboardListIcon />} />
                        <TabButton label="Create Quiz" isActive={activeTab === 'createQuiz'} onClick={() => setActiveTab('createQuiz')} icon={<PlusCircleIcon />} />
                    </ul></nav>
                    <div className="flex-grow p-6 overflow-y-auto">{renderContent()}</div>
                </main>
            </div>
        </div>
    );
};

const TabButton = ({ label, isActive, onClick, icon }: { label: string; isActive: boolean; onClick: () => void; icon: React.ReactNode }) => (
    <li><button onClick={onClick} className={`w-full flex items-center space-x-3 text-left p-3 rounded-lg font-semibold transition-all ${isActive ? 'bg-blue-600 text-white shadow-md' : 'text-gray-700 hover:bg-blue-100/70 hover:text-blue-700'}`}>{icon}<span>{label}</span></button></li>
);

const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" /></svg>;
const ChartBarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V3zm2 10a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1H6a1 1 0 01-1-1v-2zm4-4a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1V9zm4-4a1 1 0 011-1h2a1 1 0 011 1v10a1 1 0 01-1 1h-2a1 1 0 01-1-1V5z" clipRule="evenodd" /></svg>;
const ClipboardListIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" /></svg>;
const PlusCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" /></svg>;

export default AdminDashboardPage;