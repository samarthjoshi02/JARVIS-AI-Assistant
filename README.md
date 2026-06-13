"Wake up, Daddy's home!" ⚡

J.A.R.V.I.S. (Just A Rather Very Intelligent System) is a futuristic AI assistant inspired by Iron Man, combining conversational AI, voice interaction, computer vision, document intelligence, and developer tools into a single immersive experience powered by Google Gemini.

# ⚡ J.A.R.V.I.S. — Personal AI Super-Assistant

This repository contains J.A.R.V.I.S., an Iron Man-inspired AI assistant featuring a high-tech HUD visual dashboard, conversational memory (via Gemini 2.5 Flash), voice commands, multimodal image diagnostics, code syntax debugging, and PDF document summarization.

---

## 🛠️ System Prerequisites

1. **Python 3.10+**
2. **Node.js v18+**
3. **Google Gemini API Key** (Obtain for free at [aistudio.google.com](https://aistudio.google.com/))

---

## 🚀 How to Run the App Locally

To run J.A.R.V.I.S., you will need to start both the backend FastAPI server and the frontend React application.

### 1. Backend Server Setup & Start

1. Open a terminal in the `backend` directory.
2. Edit the `.env` file to add your API key:
   ```env
   GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
   ```
3. Activate the virtual environment and start the development server:
   - **PowerShell (Windows)**:
     ```powershell
     backend/venv/Scripts/python.exe -m uvicorn main:app --reload
     ```
   - The backend server will launch at `http://localhost:8000`.

### 2. Frontend App Setup & Start

1. Open a terminal in the `frontend` directory.
2. Ensure you have prepended the Node.js path if it's not set globally.
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173` to see J.A.R.V.I.S. in action!

---

## 🎨 Design Features

- **Reactor Status Ring**: Center HUD SVG concentric loops which rotate and pulse based on whether J.A.R.V.I.S. is speaking, listening, or processing queries.
- **Waveform Interface**: Canvas soundwave animations indicating vocal microphone triggers.
- **Dynamic CSS Particles**: Canvas floating nodes creating an interactive holographic visual.
- **Corner Brackets**: Retro Stark HUD frames wrapping all active modules.
