import { User } from './App';

export interface TestResult {
  id: number;
  userId: number;
  userName: string;
  testName: string;
  score: number;
  date: string;
}

export interface MCQ {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface Quiz {
  id: number;
  title: string;
  questions: MCQ[];
  publishDate: string;
}

export const mockUsers: User[] = [
  { id: 1, name: 'Alice Johnson', school: 'Maplewood High', class: '10th Grade', sex: 'Female', address: '123 Oak St', role: 'student', lastActivity: '2024-07-29T10:00:00Z' },
  { id: 2, name: 'Bob Smith', school: 'Pine Ridge Secondary', class: '9th Grade', sex: 'Male', address: '456 Pine Ave', role: 'student', lastActivity: '2024-07-29T11:30:00Z' },
  { id: 3, name: 'Charlie Brown', school: 'Maplewood High', class: '10th Grade', sex: 'Male', address: '789 Birch Ln', role: 'student', lastActivity: '2024-07-28T14:00:00Z' },
  { id: 4, name: 'Diana Prince', school: 'Northwood Academy', class: '11th Grade', sex: 'Female', address: '101 Maple Dr', role: 'student', lastActivity: '2024-07-25T09:15:00Z' },
  { id: 5, name: 'Ethan Hunt', school: 'Pine Ridge Secondary', class: '12th Grade', sex: 'Male', address: '212 Elm St', role: 'student', lastActivity: '2024-07-29T08:45:00Z' },
  { id: 6, name: 'Fiona Glenanne', school: 'Maplewood High', class: '11th Grade', sex: 'Female', address: '333 Oak Ave', role: 'student', lastActivity: '2024-07-20T18:00:00Z' },
];

export const mockTestResults: TestResult[] = [
  { id: 101, userId: 1, userName: 'Alice Johnson', testName: 'Algebra Basics', score: 95, date: '2024-07-28T12:00:00Z' },
  { id: 102, userId: 2, userName: 'Bob Smith', testName: 'Algebra Basics', score: 82, date: '2024-07-28T12:05:00Z' },
  { id: 103, userId: 3, userName: 'Charlie Brown', testName: 'Geometry Fundamentals', score: 78, date: '2024-07-27T15:30:00Z' },
  { id: 104, userId: 1, userName: 'Alice Johnson', testName: 'Geometry Fundamentals', score: 98, date: '2024-07-27T15:32:00Z' },
  { id: 105, userId: 4, userName: 'Diana Prince', testName: 'Calculus I', score: 88, date: '2024-07-26T10:00:00Z' },
  { id: 106, userId: 5, userName: 'Ethan Hunt', testName: 'Calculus I', score: 91, date: '2024-07-26T10:02:00Z' },
  { id: 107, userId: 2, userName: 'Bob Smith', testName: 'Geometry Fundamentals', score: 85, date: '2024-07-29T09:00:00Z' },
];

export const mockQuizzes: Quiz[] = [
    {
        id: 1,
        title: 'Basic Fractions Quiz',
        publishDate: '2024-07-30T09:00:00Z',
        questions: [
            {
                id: 101,
                question: 'What is the sum of \\( \\frac{1}{2} \\) and \\( \\frac{1}{4} \\)?',
                options: ['\\( \\frac{2}{4} \\)', '\\( \\frac{3}{4} \\)', '\\( \\frac{1}{6} \\)', '\\( 1 \\)'],
                correctAnswerIndex: 1,
            },
            {
                id: 102,
                question: 'Simplify the expression: \\( \\frac{3x^2}{6x} \\)',
                options: ['\\( \\frac{x}{2} \\)', '\\( \\frac{2}{x} \\)', '\\( 2x \\)', '\\( \\frac{1}{2} \\)'],
                correctAnswerIndex: 0,
            }
        ]
    },
    {
        id: 2,
        title: 'General Math Knowledge',
        publishDate: '2024-07-28T15:00:00Z',
        questions: [
            {
                id: 201,
                question: 'What is the square root of 144?',
                options: ['10', '11', '12', '13'],
                correctAnswerIndex: 2,
            },
            {
                id: 202,
                question: "In the equation \\( E=mc^2 \\), what does 'c' represent?",
                options: ['Gravity', 'The speed of light', 'Mass', 'Energy'],
                correctAnswerIndex: 1,
            },
            {
                id: 203,
                question: 'What is the value of π (pi) to two decimal places?',
                options: ['3.12', '3.14', '3.16', '3.18'],
                correctAnswerIndex: 1,
            }
        ]
    }
];