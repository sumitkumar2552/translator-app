# 🏥 Healthcare Doctor–Patient Translation Web Application

A full-stack prototype web application that acts as a real-time translation bridge between doctors and patients.  
The platform supports multilingual chat, audio message recording, conversation persistence, search, and AI-assisted summarization.

This project was built as part of a take-home assignment for **Nao Medical**.

---

## 🚀 Live Demo

🔗 Deployed Link: **(Add your Vercel deployment link here)**  
Example: https://translator-app.vercel.app

---

## 📌 Project Overview

Healthcare conversations often require fast and accurate communication between doctors and patients who may speak different languages.  
This application provides a simple real-time translation workflow with support for both text and audio interactions.

---

## ✅ Features Implemented

### Core Functionalities

- **Doctor & Patient Role-Based Chat**
  - Clear visual distinction between both roles

- **Real-Time Translation Workflow**
  - Messages are translated into the selected target language via API integration

- **Conversation Logging**
  - All messages are stored with timestamps in MongoDB

- **Audio Recording & Playback**
  - Users can record audio directly from the browser
  - Uploaded audio clips appear inside the chat thread

- **Conversation Search**
  - Keyword search across stored conversation history

- **AI-Powered Summary (Attempted)**
  - Summary generation endpoint implemented using OpenAI API

---

## 🛠 Tech Stack

### Frontend
- Next.js (App Router)
- React
- TailwindCSS

### Backend
- Next.js API Routes
- MongoDB Atlas (Database)

### AI Integration
- OpenAI API (Translation + Summarization)

### Audio Storage
- Cloudinary Upload API

---

## ⚙️ Setup Instructions (Run Locally)

### 1. Clone Repository

```bash
git clone <your-repo-link>
cd translator-app
