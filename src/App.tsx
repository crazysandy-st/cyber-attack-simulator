import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { SoundProvider } from './context/SoundContext';
import { GameProvider } from './context/GameContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MatrixBackground } from './components/visuals/MatrixBackground';
import { CyberTerminalModal } from './components/common/CyberTerminalModal';
import { AiAssistantModal } from './components/common/AiAssistantModal';
import { NotificationCenter } from './components/common/NotificationCenter';
import { SearchModal } from './components/common/SearchModal';

// Pages
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { ThreatMapPage } from './pages/ThreatMapPage';
import { LabsPage } from './pages/LabsPage';
import { LearnPage } from './pages/LearnPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { QuizPage } from './pages/QuizPage';
import { PreventionPage } from './pages/PreventionPage';
import { PreventionDetailPage } from './pages/PreventionDetailPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { BlogPage } from './pages/BlogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ResponsibleUsePage } from './pages/ResponsibleUsePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

// Labs
import { SqlInjectionLab } from './labs/SqlInjectionLab';
import { XssLab } from './labs/XssLab';
import { PasswordSecurityLab } from './labs/PasswordSecurityLab';
import { PacketFlowLab } from './labs/PacketFlowLab';
import { NetworkTopologyLab } from './labs/NetworkTopologyLab';
import { PhishingLab } from './labs/PhishingLab';
import { CsrfLab } from './labs/CsrfLab';
import { MalwareLab } from './labs/MalwareLab';
import { CryptographyLab } from './labs/CryptographyLab';
import { SecurityHeadersLab } from './labs/SecurityHeadersLab';

const rawBase = import.meta.env.BASE_URL || '/';
const BASE_PATH = rawBase.endsWith('/') && rawBase.length > 1 ? rawBase.slice(0, -1) : (rawBase === '/' ? '' : rawBase);

const normalizePath = (pathname: string): string => {
  let path = pathname;
  if (BASE_PATH && path.startsWith(BASE_PATH)) {
    path = path.slice(BASE_PATH.length);
  }
  if (!path || path === '') {
    path = '/';
  }
  if (!path.startsWith('/')) {
    path = '/' + path;
  }
  return path;
};

const getFullPath = (path: string): string => {
  const cleanPath = path.startsWith('/') ? path : '/' + path;
  return BASE_PATH + cleanPath;
};

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return normalizePath(window.location.pathname);
  });

  const [terminalOpen, setTerminalOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const navigateTo = (path: string) => {
    const normalized = normalizePath(path);
    const fullPath = getFullPath(normalized);
    window.history.pushState({}, '', fullPath);
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderContent = () => {
    if (currentPath === '/' || currentPath === '') return <LandingPage onNavigate={navigateTo} />;
    if (currentPath === '/labs') return <LabsPage onNavigate={navigateTo} />;
    if (currentPath === '/labs/sql-injection') return <SqlInjectionLab onNavigate={navigateTo} />;
    if (currentPath === '/labs/xss') return <XssLab onNavigate={navigateTo} />;
    if (currentPath === '/labs/password-security') return <PasswordSecurityLab onNavigate={navigateTo} />;
    if (currentPath === '/labs/packet-flow') return <PacketFlowLab onNavigate={navigateTo} />;
    if (currentPath === '/labs/network') return <NetworkTopologyLab onNavigate={navigateTo} />;
    if (currentPath === '/labs/phishing') return <PhishingLab onNavigate={navigateTo} />;
    if (currentPath === '/labs/csrf') return <CsrfLab onNavigate={navigateTo} />;
    if (currentPath === '/labs/malware') return <MalwareLab onNavigate={navigateTo} />;
    if (currentPath === '/labs/cryptography') return <CryptographyLab onNavigate={navigateTo} />;
    if (currentPath === '/labs/security-headers') return <SecurityHeadersLab onNavigate={navigateTo} />;
    if (currentPath === '/dashboard') return <DashboardPage onNavigate={navigateTo} />;
    if (currentPath === '/threat-map') return <ThreatMapPage />;
    if (currentPath === '/learn') return <LearnPage onNavigate={navigateTo} />;
    if (currentPath.startsWith('/courses/')) return <CourseDetailPage slug={currentPath.replace('/courses/', '')} onNavigate={navigateTo} />;
    if (currentPath === '/quiz') return <QuizPage onNavigate={navigateTo} />;
    if (currentPath === '/prevention') return <PreventionPage onNavigate={navigateTo} />;
    if (currentPath.startsWith('/prevention/')) return <PreventionDetailPage slug={currentPath.replace('/prevention/', '')} onNavigate={navigateTo} />;
    if (currentPath === '/achievements') return <AchievementsPage />;
    if (currentPath === '/leaderboard') return <LeaderboardPage />;
    if (currentPath === '/certificates') return <CertificatesPage />;
    if (currentPath === '/blog') return <BlogPage onNavigate={navigateTo} />;
    if (currentPath === '/about') return <AboutPage />;
    if (currentPath === '/contact') return <ContactPage />;
    if (currentPath === '/responsible-use') return <ResponsibleUsePage />;
    if (currentPath === '/login') return <LoginPage onNavigate={navigateTo} />;
    if (currentPath === '/register') return <RegisterPage onNavigate={navigateTo} />;
    if (currentPath === '/forgot-password') return <ForgotPasswordPage onNavigate={navigateTo} />;
    if (currentPath === '/reset-password') return <ResetPasswordPage onNavigate={navigateTo} />;
    if (currentPath === '/profile') return <ProfilePage onNavigate={navigateTo} />;
    if (currentPath === '/settings') return <SettingsPage />;
    if (currentPath === '/admin') return <AdminDashboardPage onNavigate={navigateTo} />;

    return <LandingPage onNavigate={navigateTo} />;
  };

  return (
    <AuthProvider>
      <ThemeProvider>
        <SoundProvider>
          <GameProvider>
            <div className="min-h-screen bg-[#020409] text-[#F5F7FA] relative flex flex-col selection:bg-[var(--cyber-primary)]/30">
              <MatrixBackground />

              <Navbar
                onOpenTerminal={() => setTerminalOpen(true)}
                onOpenAi={() => setAiOpen(true)}
                onOpenSearch={() => setSearchOpen(true)}
                onOpenNotifications={() => setNotificationsOpen(true)}
                onNavigate={navigateTo}
              />

              <main className="flex-1 relative z-10">
                {renderContent()}
              </main>

              <Footer onNavigate={navigateTo} />

              {/* Global Modals */}
              <CyberTerminalModal
                isOpen={terminalOpen}
                onClose={() => setTerminalOpen(false)}
                onNavigate={navigateTo}
              />

              <AiAssistantModal
                isOpen={aiOpen}
                onClose={() => setAiOpen(false)}
              />

              <NotificationCenter
                isOpen={notificationsOpen}
                onClose={() => setNotificationsOpen(false)}
              />

              <SearchModal
                isOpen={searchOpen}
                onClose={() => setSearchOpen(false)}
                onNavigate={navigateTo}
              />
            </div>
          </GameProvider>
        </SoundProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
