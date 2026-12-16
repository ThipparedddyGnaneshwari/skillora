# Skillora – AI-Powered Skill Gap Analyzer & Career Coach

**An AI-powered career guidance platform that helps users identify skill gaps, build personalized learning roadmaps, and prepare for their dream jobs.**

🏆 **Hackathon Prototype** | Presented at:
- NeuraX Hackathon 2.0 – CMR Technical Campus
- GDG Hackathon – GLEC

---

## 📌 About the Project

**Skillora** is a full-stack, AI-powered career coaching web application designed to help students and job seekers bridge the gap between their current skills and industry requirements.

Users can select a target job role, assess their existing skills, identify missing competencies, and receive personalized learning roadmaps with curated coding practice problems from **LeetCode** and **GeeksforGeeks**.

Skillora also features an integrated AI mentor powered by the Groq API, offering interactive mock interviews, career guidance, and research paper summarization.

Our goal is to make career preparation smarter, more personalized, and accessible to everyone.

---

## ✨ Key Features

### 1. AI-Powered Skill Gap Analysis
- Analyzes users' existing skills against their desired job roles.
- Identifies missing technical skills and knowledge gaps.
- Highlights important competencies to prioritize.
- Provides insights into areas that need improvement.

### 2. Personalized Learning Roadmaps
- Generates structured, step-by-step learning plans.
- Recommends relevant topics based on identified skill gaps.
- Integrates curated coding problems 
- Helps users follow a focused learning path toward their career goals.

### 3. AI Career Mentor (Groq API)

An interactive AI-powered chatbot with multiple capabilities:

**🎤 Mock Interview Simulator**
- Conducts technical and behavioral mock interviews.
- Simulates real-world interview scenarios.
- Provides instant feedback to help improve interview performance.

**📄 Research Paper Summarizer**
- Summarizes technical research papers and documentation.
- Extracts important concepts and key takeaways.
- Makes complex technical content easier to understand.

### 4. Session History & Progress Tracking
- Saves previous skill assessments.
- Maintains interview session history.
- Displays visual skill proficiency indicators.
- Helps users track their learning and improvement over time.

### 5. Secure Authentication & Cloud Database
- User authentication powered by Supabase.
- Persistent storage of user assessments and session data.
- PostgreSQL database integration.
- Personalized user experience across sessions.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, CSS3 |
| UI & Animations | Custom Interactive Network Background, 3D Stat Cards |
| Backend & Database | Supabase, PostgreSQL |
| Authentication | Supabase Auth |
| AI Integration | Groq API |


---

## 📂 Project Structure

```text
skillora/
│
├── public/
│   └── Static assets and HTML template
│
├── src/
│   ├── App.js                 # Main application routing and layout
│   ├── supabaseClient.js      # Supabase client configuration
│   ├── SkillsInput.js         # User skills and target role input
│   ├── SkillBar.js            # Skill gap and proficiency indicators
│   ├── PracticeProblems.js    # Coding problem recommendations
│   ├── Summarization.js       # AI-powered research paper summarizer
│   ├── SessionHistory.js      # Assessment and interview history
│   ├── Profile.js             # User profile management
│   ├── StatCard3D.js          # Interactive 3D statistics cards
│   └── NetworkBackground.js   # Animated network background
│
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run Skillora locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or later)
- npm (Node Package Manager)
- A [Supabase](https://supabase.com/) account and project
- A [Groq API](https://console.groq.com/) key

### Step 1: Clone the Repository

```bash
git clone https://github.com/ThipparedddyGnaneshwari/skillora.git
```

Navigate to the project directory:

```bash
cd skillora
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory of the project.

Add the following environment variables:

```env
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
REACT_APP_GROQ_API_KEY=your_groq_api_key
```

Replace the placeholder values with your actual API credentials.

**Note:** Never commit your `.env` file or expose secret API keys in a public repository. For production deployments, route privileged AI API requests through a secure backend.

### Step 4: Start the Development Server

```bash
npm start
```

Open your browser and navigate to:

```text
http://localhost:3000
```

Congratulations! 🎉 Skillora should now be running locally.

---

## 🎯 Project Goals

Skillora aims to:

- Bridge the gap between academic knowledge and industry requirements.
- Help students identify the skills needed for their dream careers.
- Provide personalized and structured learning paths.
- Improve interview readiness through AI-powered practice.
- Make technical learning more efficient and accessible.

---

## 🚀 Future Enhancements

Some potential improvements for future versions include:

- Resume analysis and AI-powered resume feedback.
- Job description analysis and skill matching.
- Personalized career recommendations.
- Advanced learning progress analytics.
- Integration with additional coding practice platforms.
- AI-generated quizzes and coding assessments.

---

## 👩‍💻 Contributors

Developed as a hackathon project and presented at:

- **NeuraX Hackathon 2.0** – CMR Technical Campus
- **GDG Hackathon** – GLEC

---


