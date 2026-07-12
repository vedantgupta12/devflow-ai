# 🚀 DevFlow AI

> An AI-powered Prompt Generator and AI Chat platform built with Next.js, Prisma, PostgreSQL, Gemini, and Groq.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-336791)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🌐 Live Demo

**Live Website:**  
https://devflow-ai-lyart.vercel.app

---

## 📌 Overview

DevFlow AI is a modern AI-powered productivity platform that helps developers, students, content creators, and professionals generate high-quality prompts using Google's Gemini model while also providing an AI chat assistant powered by Groq.

The application includes secure authentication, prompt history management, cloud database storage, and a responsive user interface.

---

# ✨ Features

## 🤖 AI Prompt Studio

- Generate optimized AI prompts
- Multiple prompt tones
- Multiple prompt lengths
- Multiple AI models
- Copy generated prompts
- Save prompts to history

---

## 💬 AI Chat

- Chat powered by Groq Llama 3.3
- Conversation memory
- Markdown support
- Copy AI responses
- Auto-scroll

---

## 📚 Prompt History

- View saved prompts
- Search prompts
- Delete prompts
- Relative timestamps
- Responsive history cards

---

## 🔐 Authentication

- Email & Password Login
- Google OAuth
- Secure JWT Sessions
- Protected Routes

---

## 🎨 UI

- Responsive Design
- Dark Theme
- Modern Dashboard
- Smooth Animations
- Mobile Friendly

---

# 🛠 Tech Stack

## Frontend

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

## Backend

- Next.js Route Handlers
- Prisma ORM
- PostgreSQL (Neon)

## Authentication

- Auth.js (NextAuth v5)
- Google OAuth

## AI APIs

- Google Gemini
- Groq

## Deployment

- Vercel

---

# 📂 Folder Structure

```bash
app/
components/
lib/
prisma/
public/
validations/
types/
```

---

# 📸 Screenshots

> Add screenshots here after deployment.

Example:

- Home Page
- Dashboard
- Prompt Studio
- AI Chat
- History
- Login Page

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/hell-12-byte/devflow-ai.git
```

Go inside the project

```bash
cd devflow-ai
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
DATABASE_URL=

AUTH_SECRET=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

GEMINI_API_KEY=

GROQ_API_KEY=
```

Run Prisma

```bash
npx prisma migrate deploy
```

Start the development server

```bash
npm run dev
```

---

# 🚀 Deployment

The application is deployed on **Vercel** with:

- Neon PostgreSQL
- Google OAuth
- Gemini API
- Groq API

---

# 📖 Future Improvements

- User Profile Page
- Favorites
- Prompt Collections
- Chat History Persistence
- Export Prompts
- Multiple AI Providers
- AI Streaming Responses

---

# 👨‍💻 Author

**Vedant Gupta**

GitHub:
https://github.com/hell-12-byte



---

# 📄 License

This project is licensed under the MIT License.