# 🎬 AI Video Generator

A full-stack AI-powered web application that enables users to generate AI images and videos from text prompts. The application includes secure authentication, cloud storage, a credit-based usage system, and a modern responsive user interface.

---

## 🚀 Features

* 🔐 Secure user authentication using Clerk
* 🎨 AI image generation from text prompts
* 🎥 AI video generation
* ☁️ Cloudinary integration for media storage
* 💳 Credit-based generation system
* 📱 Responsive and modern React UI
* ⚡ Fast REST APIs built with Express.js
* 🗄️ PostgreSQL database with Prisma ORM
* 🛡️ Secure environment variable management

---

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Axios
* React Router
* Tailwind CSS

### Backend

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* PostgreSQL

### Authentication

* Clerk

### AI Services

* Google Generative AI (Gemini)

### Media Storage

* Cloudinary

### Deployment Ready

* Vercel (Frontend)
* Railway / Render / VPS (Backend)

---

## 📂 Project Structure

```
AI-Video-Generator/
│
├── client/                 # React Frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/                 # Express Backend
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── prisma/
│   ├── configs/
│   ├── utils/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd AI-Video-Generator
```

---

### 2. Install Dependencies

Frontend

```bash
cd client
npm install
```

Backend

```bash
cd ../server
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file inside both the `client` and `server` folders.

Example:

```
DATABASE_URL=

GOOGLE_CLOUD_API_KEY=

CLERK_SECRET_KEY=

CLERK_WEBHOOK_SECRET=

CLOUDINARY_URL=

VITE_CLERK_PUBLISHABLE_KEY=

VITE_BACKEND_URL=
```

---

### 4. Database Migration

```bash
npx prisma migrate deploy
```

or

```bash
npx prisma migrate dev
```

---

### 5. Start Backend

```bash
npm run dev
```

---

### 6. Start Frontend

```bash
npm run dev
```

---

## 🌐 Environment Variables

### Backend

| Variable             | Description                  |
| -------------------- | ---------------------------- |
| DATABASE_URL         | PostgreSQL connection string |
| GOOGLE_CLOUD_API_KEY | Google Generative AI API Key |
| CLERK_SECRET_KEY     | Clerk Secret Key             |
| CLERK_WEBHOOK_SECRET | Clerk Webhook Secret         |
| CLOUDINARY_URL       | Cloudinary connection URL    |

### Frontend

| Variable                   | Description           |
| -------------------------- | --------------------- |
| VITE_CLERK_PUBLISHABLE_KEY | Clerk Publishable Key |
| VITE_BACKEND_URL           | Backend API URL       |

---

## 🔒 Security

Sensitive credentials are not included in this repository.

Create your own `.env` files using the provided environment variable names.

---

## 📸 Application Workflow

1. User signs in using Clerk Authentication.
2. User enters a text prompt.
3. Backend validates the request.
4. Google AI generates media.
5. Generated media is uploaded to Cloudinary.
6. Credits are deducted from the user's account.
7. Media is displayed in the dashboard.

---

## 🚀 Future Improvements

* Image editing support
* Video style customization
* Prompt history
* Download manager
* Multiple AI model selection
* Admin dashboard
* Payment gateway integration
* Usage analytics
* Rate limiting
* Docker support
* CI/CD pipeline
* Unit and Integration Tests

---

## 📄 License

This project is created for educational and portfolio purposes.

## 👨‍💻 Author

**Krishan Gopal**

This project was developed as part of my learning journey in Full Stack Development and Generative AI. It demonstrates modern web development practices, secure authentication, cloud storage integration, and AI-powered media generation.

- GitHub: https://github.com/KRISHAN2310
- LinkedIn: https://www.linkedin.com/in/krishan-gopal-prajapat-207a963b4/
- Email: krishangopal1394@gmail.com