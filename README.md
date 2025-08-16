# 🏋 Fitness Tracker

A *React-based fitness tracking application* with authentication, workout logging, goal setting, and progress analytics.

## 🚀 Live Demo

Explore the full application with authentication, workout management, goal tracking, and analytics.

---

## ✨ Key Features

### 🔐 Authentication

* Secure JWT-based login and registration
* Protected routes with persistent sessions
* User profiles with personalized data

### 📊 Dashboard

* Real-time statistics: workouts, time, calories burned
* Recent activity overview
* Visual goal progress tracking
* Quick workout/goal entry
* Achievement badges for milestones

### 💪 Workouts

* Support for multiple exercise types (Running, Weightlifting, Yoga, Cycling, Swimming, etc.)
* Detailed logging with duration, calories, and notes
* Complete workout history with filters
* Personal records & progress tracking

### 🎯 Goals

* SMART fitness goals (weight loss, strength, endurance, etc.)
* Visual progress tracking with deadlines
* Achievement system with unlockable badges

### 📈 Analytics

* Interactive charts for workouts, calories, and trends
* Weekly/monthly performance statistics
* Goal completion analytics
* Track personal records
* Export fitness journey data

---

## 🛠 Tech Stack

* *React 18* – functional components & hooks
* *React Router v6* – routing & protected routes
* *JWT Authentication* – secure sessions
* *Context API* – global state management
* *Local Storage* – persistent data
* *Date-fns* – date formatting & manipulation
* *Axios* – API requests
* *Responsive CSS* – mobile-first design

---

## 📁 Project Structure


src/
├── components/
│   ├── Analytics.js       # Charts and visualizations
│   ├── GoalSetting.js     # Goal creation and management
│   ├── Navbar.js          # Navigation header
│   └── ProtectedRoute.js  # Route protection
├── contexts/
│   └── AuthContext.js     # Authentication state management
├── pages/
│   ├── Analytics.js       # Analytics page
│   ├── Dashboard.js       # Dashboard overview
│   ├── Goals.js           # Goals page
│   ├── Login.js           # Login page
│   ├── Profile.js         # User profile & achievements
│   ├── Register.js        # Registration page
│   └── Workouts.js        # Workout management
├── services/
│   └── mockApi.js         # Mock API for simulation
├── utils/
│   └── helpers.js         # Utility functions
├── App.js                 # Main app with routing
├── index.js               # Entry point
└── index.css              # Global styles


---

## 🚀 Getting Started

### Clone Repository

bash
git clone https://github.com/ramya-1303/fitness-tracker.git
cd fitness-tracker


### Install & Run

bash
npm install
npm start


Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Login

bash
Email: demo@fitness.com
Password: password123


---

## 🔒 Security & Performance

* JWT-secured authentication
* Input validation & sanitization
* Protected routes to prevent unauthorized access
* Mobile-first responsive design
* Optimized state management for performance

---

## 🎯 Project Highlights

✅ Complete authentication system
✅ Multi-page architecture (Dashboard, Workouts, Goals, Analytics, Profile)
✅ Advanced workout tracking with multiple exercise types
✅ SMART goal management with progress tracking
✅ Interactive analytics & personal records
✅ Achievement badges & milestones
✅ Responsive mobile-first design
✅ Persistent data storage

---

## 📋 Available Scripts

bash
npm start      # Run development server
npm test       # Run test suite
npm run build  # Production build
npm run eject  # Eject from CRA


---

## 📄 License

This project is licensed under the MIT License.

---