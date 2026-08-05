# CYBER ATTACK SIMULATOR

> **"Learn. Simulate. Defend."**  
> *"Understand the Attack. Master the Defense."*

[![Platform](https://img.shields.io/badge/Platform-Full--Stack%20EdTech-00BFFF?style=for-the-badge)](https://github.com)
[![License](https://img.shields.io/badge/License-MIT-00FF66?style=for-the-badge)](LICENSE)
[![Security](https://img.shields.io/badge/Security-100%25%20Sandboxed-FF3344?style=for-the-badge)](#responsible-use-policy)

CYBER ATTACK SIMULATOR is a premium, interactive, hacker-themed cybersecurity learning and attack-simulation platform. Designed for students, security beginners, developers, and SOC analysts, it provides visual, safe, sandboxed educational demonstrations of web application vulnerabilities and defensive engineering controls.

---

## 📸 Platform Interface Preview

```
+-----------------------------------------------------------------------------------+
|  CYBER ATTACK SIMULATOR  [SOC COMMAND CENTER]             [THEME: CYBER BLUE]     |
|-----------------------------------------------------------------------------------|
|                                                                                   |
|  [ 3D THREAT GLOBE ]         [ MOCK AST QUERY VIEWER ]        [ PACKET HOP FLOW ] |
|  Connected Global Nodes      SELECT * FROM users WHERE...     Client -> Router    |
|  Synthetic Attack Arcs       Parameterized vs Concatenated    TLS Port 443 Audit  |
|                                                                                   |
|  [ 10 SANDBOXED LABS ]       [ SOC METRICS DASHBOARD ]        [ CERTIFICATES ]    |
|  SQLi, XSS, Passwords        94.6% Defense Rate               Verified Hash ID    |
|                                                                                   |
+-----------------------------------------------------------------------------------+
```

---

## 🌟 Key Features & Capabilities

- **10 Interactive Sandboxed Labs**:
  - **SQL Injection**: Parameterized query AST visualizer & mock login authentication bypass.
  - **Cross-Site Scripting (XSS)**: Reflected/DOM XSS sandbox & DOMPurify output encoding.
  - **Password Security & Entropy**: Complexity analyzer, candidate attempt speed simulator, Argon2id/bcrypt key-derivation mechanics.
  - **Packet Flow Inspector**: Animated network flow across Device → Switch → Router → Firewall → Server with Wireshark-style header inspector.
  - **Network Topology & Ports**: Port exposure audit (80 HTTP, 443 HTTPS, 22 SSH, 53 DNS, 5432 Postgres).
  - **Phishing Awareness**: Email header inspection challenge detecting spoofed domains and urgent call-to-actions.
  - **CSRF Learning Lab**: Cross-site request forgery visualization comparing missing vs secret Anti-CSRF tokens & `SameSite=Strict` cookies.
  - **Malware Education**: Visual taxonomy covering Viruses, Worms, Trojans, Ransomware, and Botnet C2 networks.
  - **Cryptography Playground**: Caesar shift cipher, SHA-256 visual hashing, and AES-256 symmetric encryption.
  - **Security Headers Lab**: Audit checklist for CSP, HSTS, X-Frame-Options, and Referrer-Policy response headers.

- **SOC Operations Center & 3D Threat Globe**:
  - Rotating Canvas 2D/3D Cyber Globe displaying synthetic global attack arcs.
  - Real-time SOC dashboard featuring Recharts weekly activity bar charts, severity donut charts, and live event feed.

- **Gamification & Certification**:
  - XP & Level System progressing from Level 1 (*Cyber Rookie*) to Level 7 (*Cyber Guardian*).
  - 10 Unlockable Badges (*SQL Defender, XSS Guardian, Password Master, Network Explorer, Phishing Detective, Quiz Champion*).
  - High-resolution Certificate of Completion with verification hash and print/export functionality.

- **Selectable Themes & Accessibility**:
  - Cyber Blue (`#00BFFF` default), Matrix Green (`#00FF66`), and Red Team (`#FF3344`).
  - Reduced Motion toggle and Web Audio API synthesized cyber sound effects.

---

## 🏗️ Architecture & Technology Stack

- **Frontend**: React 18 + Vite + TypeScript + Tailwind CSS + Lucide React + Recharts + HTML5 Canvas API + Web Audio API.
- **Backend**: Node.js + Express.js + JSON Web Tokens (JWT) + bcryptjs + Mongoose / Local Memory Fallback.
- **Database**: MongoDB (Mongoose schemas for Users, Labs, Courses, Quizzes, Achievements, Certificates, EventLogs).

---

## 📁 Directory Structure

```
PROJECT CYBER ATTACK SIMULATOR/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── README.md
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── assets/
│   │   └── audio.ts (Synthesized Web Audio API sound engine)
│   ├── types/
│   │   ├── index.ts
│   │   └── lab.ts
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   ├── ThemeContext.tsx
│   │   ├── SoundContext.tsx
│   │   └── GameContext.tsx
│   ├── components/
│   │   ├── common/ (CyberButton, CyberCard, CyberTerminalModal, AiAssistantModal, SearchModal, NotificationCenter)
│   │   ├── layout/ (Navbar, Footer)
│   │   └── visuals/ (CyberGlobe, HeroTerminal, MatrixBackground)
│   ├── pages/ (21 Pages: Landing, Dashboard, ThreatMap, Labs, Learn, Quiz, Prevention, Achievements, Leaderboard, Certificates, Blog, About, Contact, ResponsibleUse, Login, Register, ForgotPassword, ResetPassword, Profile, Settings, AdminDashboard)
│   └── labs/ (10 Interactive Sandboxed Security Labs)
└── server/
    ├── server.js (Express REST API Server)
    └── seed.js (Database Seeding Script)
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher

### Quick Start Commands

```bash
# 1. Install dependencies
npm install

# 2. Start Frontend Development Server (Port 3000)
npm run dev

# 3. Start Backend Express API Server (Port 5000)
npm run server
```

---

## ⚠️ Responsible Use Policy & Security Boundary

> **MANDATORY EDUCATIONAL STATEMENT**  
> CYBER ATTACK SIMULATOR is designed strictly for **educational, training, and defensive security research purposes**. All offensive security visualizations operate exclusively against synthetic mock data, client-side sandboxes, and intentionally vulnerable local components.
>
> The application does **NOT** contain, execute, or generate real malware, network scanners, exploit payloads, brute-force engines, or external targeting tools. Users must adhere to ethical cybersecurity standards and applicable laws.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.
