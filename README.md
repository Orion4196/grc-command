# GRC Command — Enterprise IRM & Governance Workbench

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://grc-command.netlify.app/)
![Category](https://img.shields.io/badge/Category-Enterprise%20GRC-1E3A5F?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

> **Enterprise Integrated Risk Management simulator modeling Three Lines of Defense (3LoD) ownership, Test of Design vs. Operating Effectiveness, time-bound policy exceptions, KRI/KCI thresholds, and executive decision governance.**

**Tags:** `3LoD` · `Enterprise IRM` · `Policy Exceptions` · `KRIs`

🔗 **Live Application:** [https://grc-command.netlify.app/](https://grc-command.netlify.app/)

---

## Screenshots

### Three Lines of Defense (3LoD) & Governance Hub
![Three Lines of Defense Hub](docs/screenshots/three-lines-of-defense.png)

### IRM Operations Simulator (Control Assurance, Exceptions & KRIs)
![IRM Operations Simulator](docs/screenshots/irm-operations.png)

---

## Key Capabilities

| Module | What It Covers |
| --- | --- |
| **Three Lines of Defense Hub** | Interactive Board-to-3LoD architecture explorer detailing mandates for `1LoD` (Business Units & IT Control Owners), `2LoD` (Enterprise GRC, Risk & Compliance), and `3LoD` (Internal Audit), plus a “Who Owns This?” accountability sorter. |
| **IRM Operations Simulator** | Live control assurance workbench toggling **Test of Design (ToD)** and **Operating Effectiveness (ToE)** across enterprise controls (`CTL-*`), triaging time-bound Risk Exceptions & Audit Issues, and monitoring KRI vs. KCI thresholds against Board Risk Appetite. |
| **AVP Interview Simulator** | 10 executive GRC decision-making scenarios testing governance trade-offs and escalation judgment. |
| **Corporate Jargon Translator & Cheat Sheet** | Toggleable inline executive phrasing translator paired with a 22-term GRC Jargon Glossary. |

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React, Motion

---

## Project Structure

```text
├── docs/screenshots/
├── src/
│   ├── components/
│   │   ├── ThreeLinesHub.tsx
│   │   ├── IrmSimulator.tsx
│   │   ├── InterviewSimulator.tsx
│   │   ├── JargonGlossary.tsx
│   │   ├── ConfirmResetModal.tsx
│   │   └── StatusPill.tsx
│   ├── context/
│   │   └── JargonContext.tsx
│   ├── data/
│   │   ├── demoData.ts
│   │   └── glossaryData.ts
│   ├── types/
│   │   └── grc.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:3000)
npm run dev

# Typecheck & build
npm run lint
npm run build
```
