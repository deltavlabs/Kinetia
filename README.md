# Kinetia — Interactive STEM Learning Platform

**Live Demo:** [https://kinetia-edu.vercel.app/](https://kinetia-edu.vercel.app/)

**Kinetia** is a free, open, interactive educational platform designed to help students master **Mathematics, Physics, Chemistry, Engineering, Computer Science, Electronics, Aerospace, and Data Science** from Primary School to University by touching live simulations, solving real official exams, and tracking progress through gamified leagues and verifiable certificates.

Built by **[DeltaV Labs](https://delta-v-labs.vercel.app/)**.

---

## Key Features

- **Adaptive 4-Stage STEM Curriculum (Primary → University)**
  - 122 topics and 366 subtopics spanning Mathematics, Physics, Chemistry, and Applied Engineering.
  - Visual theory modules, worked step-by-step examples, interactive flashcards, 1-page printable formula sheets, and an interactive STEM glossary.
- **9 Real-Time Interactive Laboratories & Arcade Games (60 FPS Canvas / SVG)**
  - Projectile Ballistics (Earth, Mars, Moon + quadratic air drag)
  - Ideal Gas Thermodynamics (`PV = nRT` live particle piston)
  - Chemistry Molecular Builder & Stoichiometry Balancer
  - Ohm's Law & Circuit Workshop
  - Waves & Constructive/Destructive Interference
  - Beam Torque & Static Equilibrium
  - 2D Vector Resultant Challenge
  - Lightning STEM Quiz & 60-Second Mental Math Time Attack
- **Official & Solved Exams Hub**
  - PAU/EBAU, UCM, UPM, and MIT-style exam problems with progressive hints, step-by-step solutions, timed **Mock Exam Mode**, and clean PDF/print export.
- **Advanced Study Tools**
  - **Collapsible Calculation Whiteboard** (HTML5 Canvas with pen colors, eraser, undo, and millimeter/grid background).
  - **Floating STEM Toolbox** (formula quick reference, scientific calculator, function grapher, 7-category engineering unit converter, and full 118-element periodic table).
  - **Focus Mode & Procedural Audio** (Pomodoro timer + synthesized Lo-Fi / White Noise / Rain ambient audio via Web Audio API).
  - **Smart Error Bank**, Study Notebook, Favorites, and Exam Planner.
- **Gamification, Leagues & Official Certificates**
  - XP ranks, daily missions, streaks, Bronze-to-Diamond leagues, friend codes, and private friend leaderboards.
  - Auto-issued **Subject Certificates** and **Stage Honors Diplomas** with unique verification IDs (`CERT-...`) and public verification page.
- **Strict Bilingual Internationalization & Accessibility**
  - Instant switching between **Spanish (ES) and English (EN)** across all 8 subjects, laboratories, exams, arcade modes, and UI.
  - Light/Dark themes, OpenDyslexic-friendly reading mode, high-contrast mode, and full JSON progress backup/restore.
- **Cloud Sync & Real Authentication**
  - Powered by **Firebase Authentication** (Google with account selector, GitHub, Email/Password) + **Cloud Firestore** sync, alongside an explicit offline **Guest Mode** backed by `localStorage`.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide Icons, HTML5 Canvas & SVG
- **Backend / Auth / Persistence:** Firebase Authentication, Cloud Firestore, LocalStorage fallback
- **Testing & Quality:** Node built-in test runner (`node:test` via `tsx`) covering physics engines, curricula, i18n parity, auth roles, certificates, and STEM tools
- **Deployment:** Vercel (SPA rewrites via `vercel.json`)

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build for production
npm run build
```

---

## Author & Contact

Developed by **[DeltaV Labs](https://delta-v-labs.vercel.app/)**  
Website: [https://delta-v-labs.vercel.app/](https://delta-v-labs.vercel.app/)  
GitHub: [https://github.com/deltavlabs](https://github.com/deltavlabs)  
LinkedIn: [https://www.linkedin.com/company/deltav-labs](https://www.linkedin.com/company/deltav-labs)  
Contact: [deltavlabs.dev@gmail.com](mailto:deltavlabs.dev@gmail.com)
