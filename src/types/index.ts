export type ThemeMode = 'cyber-blue' | 'matrix-green' | 'red-team';

export interface User {
  id: string;
  displayName: string;
  email: string;
  role: 'USER' | 'MODERATOR' | 'ADMIN';
  avatar?: string;
  bio?: string;
  level: number;
  xp: number;
  achievements: string[];
  completedLabs: string[];
  quizHistory: QuizAttempt[];
  certificates: CertificateItem[];
  leaderboardOptOut?: boolean;
  createdAt: string;
}

export interface QuizAttempt {
  quizId: string;
  score: number;
  maxScore: number;
  percentage: number;
  completedAt: string;
}

export interface CertificateItem {
  id: string;
  courseTitle: string;
  issueDate: string;
  verificationId: string;
  userName: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'achievement' | 'lab';
  timestamp: string;
  read: boolean;
}

export interface SimulationEvent {
  id: string;
  timestamp: string;
  type: 'SQL Injection' | 'XSS Attack' | 'Failed Login' | 'Firewall Trigger' | 'Packet Inspection' | 'Phishing Alert' | 'CSRF Attempt';
  severity: 'low' | 'medium' | 'high' | 'critical';
  sourceIp: string;
  target: string;
  status: 'BLOCKED' | 'DETECTED' | 'SIMULATED' | 'DEFENDED';
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  durationMinutes: number;
  modulesCount: number;
  xpReward: number;
  lessons: CourseLesson[];
}

export interface CourseLesson {
  id: string;
  title: string;
  theory: string;
  visualExplanation: string;
  codeExample?: string;
  secureApproach?: string;
  quizQuestions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: 'LABS' | 'QUIZZES' | 'SECURITY' | 'PROGRESSION';
  xpReward: number;
  unlockedAt?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
}
