# 💼 My Developer Portfolio

This is my personal developer portfolio built using **JavaScript**, **Tailwind CSS**, and modern UI practices. It showcases my skills, projects, and contact details in a clean, responsive layout.

## 🚀 Features
- Dark/light mode toggle
- Responsive design for all devices
- Animated sections using GSAP
- Sections: About Me, Skills, Projects, Contact
- Resume download option

## 🛠️ Tech Stack
- HTML, CSS, JavaScript
- Tailwind CSS
- GSAP for animations
- Vite+React

## 🌐 Live Demo
[👉 Click here to view the live site](https://my-portfolio-tau-three-zjc7agqn8u.vercel.app/)


## 🔧 Setup Instructions
```bash
git clone https://github.com/Shahbaz9832/My-Portfolio.git
cd My-Portfolio
npm install
npm run dev


## AI Portfolio Chat Widget

A floating chat assistant is integrated into the portfolio through
`src/components/ChatWidget.jsx` and `src/components/ChatWidget.css`.
It uses the existing FastAPI streaming endpoint at `/chat`.

### Local setup

1. Start the FastAPI backend on `http://127.0.0.1:8000`.
2. Copy `.env.example` to `.env` in this frontend project.
3. Keep `VITE_API_URL=http://127.0.0.1:8000` for local development.
4. Run `npm install` and `npm run dev`.

For deployment, set `VITE_API_URL` to the deployed backend URL in Vercel.
Also configure the backend's `FRONTEND_URL` to the deployed portfolio URL.
Do not put the Groq API key in this frontend project.
