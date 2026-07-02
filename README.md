# IntelliHire AI - Full-Stack Interview Preparation Platform

IntelliHire AI is a production-ready, AI-powered interview simulation and analytics dashboard. Candidates can upload resumes for immediate ATS evaluation, run coding compiler simulations, and attend adaptively generated interview modules while tracking eye-contact, confidence, and speech hesitation telemetry metrics.

## Tech Stack Overview

- **Frontend**: Next.js 15, React, Tailwind CSS, Framer Motion, Recharts
- **Backend**: FastAPI, Python, WebSockets, REST APIs
- **Machine Learning Integration**: spaCy (resume parser), Whisper & Sentence Transformers (similarity evaluations)

---

## Directory Structure

```text
frontend/         # Next.js App Router and responsive glassmorphism views
backend/          # FastAPI async routes, mock engines, and WS telemetry channels
database/         # MongoDB collection models
README.md         # Deployment & documentation manual
```

---

## Getting Started

### 1. Requirements

Ensure you have the following installed:
- [Node.js (v18 or higher)](https://nodejs.org)
- [Python (v3.9 or higher)](https://python.org)

---

### 2. Backend Installation

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install pip dependencies:
   ```bash
   pip install fastapi uvicorn pydantic python-multipart
   ```
3. Run the FastAPI development server:
   ```bash
   python main.py
   ```
   *The Swagger interface will be active at: http://localhost:8000/docs*

---

### 3. Frontend Installation

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install standard Node packages:
   ```bash
   npm install
   ```
3. Run the development portal:
   ```bash
   npm run dev
   ```
   *Open http://localhost:3000 to interact with the platform dashboard.*

---

## Key Features Built-In

1. **ATS Resume Analyzer**: Immediate parsing of skills gaps, education, and suggestions.
2. **Adaptive Mock Interview**: HR, DSA, OOPs, and custom topics telemetry room.
3. **Webcam telemetry matrix**: Evaluates emotion confidence percentages and eye tracking attention indicators.
4. **Interactive Coding Sandbox**: Secure coding board with compiler test runs and time complexity indicators.
5. **Leaderboard Gamification**: Collect XP points, badges, and streaks.

---

*This project is built and optimized for final-year major projects, placements, and SaaS presentations.*
