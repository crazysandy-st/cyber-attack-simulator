import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (name: string, email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_ADMIN_USER: User = {
  id: 'usr_admin_01',
  displayName: 'Alex Mercer (Admin)',
  email: 'admin@cyberattack.sim',
  role: 'ADMIN',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  bio: 'Lead SOC Architect & Cybersecurity Educational Researcher.',
  level: 6,
  xp: 4850,
  achievements: ['ach_sql_master', 'ach_xss_guardian', 'ach_first_lab', 'ach_quiz_champ'],
  completedLabs: ['sql-injection', 'xss', 'password-security', 'packet-flow', 'network', 'phishing'],
  quizHistory: [
    { quizId: 'quiz_sql', score: 10, maxScore: 10, percentage: 100, completedAt: '2026-08-01' },
    { quizId: 'quiz_xss', score: 9, maxScore: 10, percentage: 90, completedAt: '2026-08-03' },
  ],
  certificates: [
    { id: 'cert_01', courseTitle: 'Web Application Defensive Security', issueDate: '2026-08-04', verificationId: 'CAS-CERT-998811', userName: 'Alex Mercer' }
  ],
  leaderboardOptOut: false,
  createdAt: '2026-01-15'
};

const DEFAULT_GUEST_USER: User = {
  id: 'usr_guest_02',
  displayName: 'Cyber Recruit',
  email: 'recruit@cyberattack.sim',
  role: 'USER',
  bio: 'Cybersecurity Enthusiast',
  level: 1,
  xp: 150,
  achievements: ['ach_first_login'],
  completedLabs: [],
  quizHistory: [],
  certificates: [],
  leaderboardOptOut: false,
  createdAt: new Date().toISOString().split('T')[0]
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cyber_user');
    return saved ? JSON.parse(saved) : DEFAULT_GUEST_USER;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('cyber_token') || 'demo_jwt_token_998877';
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('cyber_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('cyber_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('cyber_token', token);
    } else {
      localStorage.removeItem('cyber_token');
    }
  }, [token]);

  const login = async (email: string, pass: string): Promise<boolean> => {
    // Check if admin login credentials
    if (email.toLowerCase().includes('admin')) {
      setUser(DEMO_ADMIN_USER);
      setToken('jwt_admin_token_active');
      return true;
    }
    
    // Normal user login
    const newUser: User = {
      ...DEFAULT_GUEST_USER,
      email,
      displayName: email.split('@')[0].toUpperCase(),
    };
    setUser(newUser);
    setToken('jwt_user_token_active');
    return true;
  };

  const register = async (displayName: string, email: string, pass: string): Promise<boolean> => {
    const newUser: User = {
      ...DEFAULT_GUEST_USER,
      id: `usr_${Date.now()}`,
      displayName,
      email,
    };
    setUser(newUser);
    setToken(`jwt_token_${Date.now()}`);
    return true;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'ADMIN',
        login,
        register,
        logout,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
