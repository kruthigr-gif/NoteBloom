# 🌸 NoteBloom — Your Notes. Your Focus. Your Growth.

<p align="center">
  <b>A gamified learning and note-taking platform powered by AI.</b>
  <br/>
  Transform everyday note-taking into an engaging learning experience with intelligent study assistance, real-time spelling correction, productivity tracking, and interactive virtual companions.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0.0-9B8AE8?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Node.js-Backend-43853D?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/AI-Integrated-8A63D2?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" />
</p>

---

## ✨ Overview

**NoteBloom** is a gamified educational note-taking web application that combines a rich-text editor, AI-powered study assistance, productivity tools, and interactive virtual companions in one workspace.

Unlike traditional note-taking applications, NoteBloom makes studying more engaging through an XP-based leveling system, typing-speed analytics, animated study companions, and a built-in Pomodoro timer.

With optional integration for **OpenAI GPT** and **xAI Grok**, users can summarize notes, ask questions, and expand their study material without leaving the application.

## 📸 Screenshot

<p align="center">
  <img src="Screenshot%202026-12-12%20141632.png" alt="NoteBloom application screenshot" width="100%" />
</p>

## 🚀 Features

### 📝 1. Smart Note-Taking Workspace
- Rich-text editor with bold formatting, text colors, highlights, and adjustable font sizes.
- Create, edit, delete, and organize multiple notes.
- Automatic local persistence using browser LocalStorage.
- Clean paste handling and automatic conversion of legacy Markdown notes.
- Safe note-title rendering to prevent HTML injection.

### 🤖 2. AI-Powered Study Assistant
- Integrated AI chatbot for academic questions and explanations.
- Supports OpenAI and xAI Grok providers.
- Context-aware responses using the active note.
- Maintains conversation history across up to 20 messages.
- AI-generated summaries with a local fallback when AI is unavailable.
- Custom instructions to personalize AI responses.

### ✍️ 3. Real-Time Auto-Heal Spelling
- Automatically detects and corrects common spelling mistakes while typing.
- Preserves capitalization and existing text formatting.
- Maintains cursor position during corrections.
- Awards XP for every automatic correction.
- Can be enabled or disabled through the editor toolbar.

### 🎮 4. Gamification & XP System
- Earn experience points through productive study activities.
- Level up as you accumulate XP.
- Dynamic XP thresholds that increase with each level.
- Animated level-up notifications and synthesized achievement sounds.
- Encourages consistent learning through interactive feedback.

### ⚡ 5. Flow State & Typing Analytics
- Real-time typing speed measurement using a rolling 10-second window.
- Animated SVG speedometer displaying Words Per Minute (WPM).
- Tracks typing accuracy and synthesis multiplier.
- Automatically resets typing speed when activity stops.

### 🐾 6. Interactive Virtual Study Companions

Choose from four animated companions that react to your study activity.

| Companion | Character |
|---|---|
| 🦉 Blinky | The Owl |
| 🐱 Neko | The Cat |
| 🐰 Usagi | The Rabbit |
| 🐧 Pippin | The Penguin |

- Companions respond dynamically to typing activity.
- Celebrate achievements with animated reactions.
- Fall asleep after 12 seconds of inactivity.
- Display a wake-up notification after 30 minutes of inactivity.

### ⏱️ 7. Pomodoro Focus Timer
- Built-in 25-minute focus sessions.
- Animated SVG progress ring.
- Completion notifications and synthesized chime sounds.
- Awards 15 XP for completing a focus session.

### 🧠 8. Context Expander & Study Flashcards
- Automatically identifies academic concepts from notes.
- Extracts definitions using local pattern matching.
- Uses a built-in academic glossary.
- Optionally uses AI for additional concept extraction.
- Generates deduplicated study flashcards from learning material.

### 🎨 9. Themes, Audio & Customization
- Four customizable visual themes:
  - 💜 Periwinkle
  - 🌅 Sunset
  - 🌿 Forest
  - 💠 Cyberpunk
- Synthesized audio feedback using the Web Audio API.
- Toggleable sound effects.
- Custom AI instructions and provider preferences.
- Responsive sliding navigation and dashboard panels.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| AI Integration | OpenAI API, xAI Grok API |
| Storage | Browser LocalStorage |
| Rich Text | ContentEditable API |
| Audio | Web Audio API |
| Visualization | SVG |
| Server Configuration | dotenv |
| Development | npm, Node.js |

---

## 🏗️ Architecture

NoteBloom follows a lightweight client-server architecture.

```text
                 ┌─────────────────────────┐
                 │       NoteBloom UI      │
                 │   HTML + CSS + JS       │
                 └────────────┬────────────┘
                              │
              ┌───────────────┴───────────────┐
              │                               │
     ┌────────▼────────┐            ┌─────────▼────────┐
     │   LocalStorage  │            │  Express Server  │
     │                 │            │                  │
     │ Notes           │            │  /api/health     │
     │ Preferences     │            │  /api/chat       │
     │ XP & Levels     │            │                  │
     └─────────────────┘            └─────────┬────────┘
                                              │
                                    ┌─────────▼────────┐
                                    │   AI Providers   │
                                    │                  │
                                    │  OpenAI GPT      │
                                    │  xAI Grok        │
                                    └──────────────────┘
```

### Project Structure

```text
notebloom/
│
├── server.js           # Express server and AI API proxy
├── package.json        # Project metadata and dependencies
├── .env.example        # Environment configuration template
│
├── index.html          # Main application interface
├── styles.css          # Themes, layouts and animations
├── app.js              # Core application logic
├── sounds.js           # Web Audio API sound controller
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js (v18 or later recommended)
- npm
- An OpenAI or xAI API key (optional, for AI features)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/notebloom.git
cd notebloom
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a template.

```env
PORT=3000

# OpenAI Configuration
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini

# xAI Grok Configuration
GROK_API_KEY=
GROK_MODEL=grok-2-latest
```

Add your API key to the provider you want to use.

**Note:** AI functionality is optional. The application can run without API keys, with AI-dependent features displaying appropriate configuration messages or using available local fallbacks.

Never commit your actual `.env` file or expose API keys in a public repository.

### 4. Start the Application

```bash
npm start
```

For development:

```bash
npm run dev
```

### 5. Open in Browser

```text
http://localhost:3000
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Serves the NoteBloom frontend |
| GET | `/api/health` | Checks server and AI provider configuration |
| POST | `/api/chat` | Proxies AI completion requests |

### Health Check Response

```json
{
  "ok": true,
  "hasOpenAI": false,
  "hasGrok": false
}
```

The response dynamically reflects the server's configured AI providers.

---

## 🔒 Data & Security

- Notes and user preferences are stored locally in the browser.
- AI API requests are proxied through the Express backend when server-side credentials are configured.
- API credentials should be maintained in environment variables.
- Note titles are rendered using `textContent` to reduce HTML injection risks.
- The application does not require a dedicated database for its current functionality.

---

## ✅ Verification & Testing

The project has been locally verified through:

- Successful dependency installation using `npm install`.
- JavaScript syntax validation using `node --check`.
- Successful application startup through the Express server.
- HTTP 200 response from the main application route.
- Successful `/api/health` endpoint verification.
- Expected HTTP 400 configuration response from `/api/chat` when no API keys are configured.

---

## 🔮 Future Enhancements

- [ ] Cloud synchronization across multiple devices.
- [ ] User authentication and personalized study profiles.
- [ ] Database integration for persistent cloud storage.
- [ ] Export notes as PDF, Markdown, and DOCX.
- [ ] Customizable Pomodoro durations and study schedules.
- [ ] Advanced AI-generated quizzes and practice tests.
- [ ] Spaced-repetition flashcard system.
- [ ] Collaborative note-taking and sharing.
- [ ] Detailed productivity dashboards and study analytics.

---

## 💡 Project Highlights

| Capability | Implementation |
|---|---|
| AI Study Assistant | OpenAI and Grok integration |
| Smart Editing | Caret-preserving spelling correction |
| Productivity | Pomodoro focus timer |
| Gamification | XP, levels and achievements |
| Analytics | Rolling WPM measurement |
| Virtual Companions | Four animated SVG characters |
| Study Intelligence | Glossary, extraction and flashcards |
| Audio Feedback | Offline Web Audio synthesis |
| Persistence | Browser LocalStorage |

---

## 👩‍💻 Author

**Kruthi G R**

B.Tech — Computer Science and Engineering

---

<p align="center">
  🌸 <b>NoteBloom</b> — Make every note count. Make every study session bloom. 🌸
</p>