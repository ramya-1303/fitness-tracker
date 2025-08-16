# 🏋️ FitTracker - Advanced Fitness Tracking Application

A comprehensive, multi-page React application with JWT authentication, beautiful UI, and advanced fitness tracking features.

## ✨ Features

### 🔐 Authentication System
- **JWT Token Authentication**: Secure login/logout with token persistence
- **User Registration**: Create new accounts with validation
- **Protected Routes**: Secure pages requiring authentication
- **Local Storage**: Persistent login sessions

### 📱 Multi-Page Application
- **Dashboard**: Overview with stats, recent activity, and motivation
- **Workouts Page**: Add, view, and manage workout history
- **Profile Page**: User information, achievements, and fitness journey
- **Responsive Navigation**: Sticky navbar with user info and logout

### 🎨 Enhanced UI/UX
- **Stock Fitness Images**: High-quality Unsplash images throughout
- **Modern Design**: Gradient backgrounds, cards, and animations
- **Mobile-First**: Fully responsive design for all devices
- **Interactive Elements**: Hover effects, smooth transitions

### 💪 Workout Features
- **Workout Types**: Pre-defined categories with images (Running, Yoga, etc.)
- **Smart Forms**: Dropdowns for workout selection
- **Detailed History**: View all workouts with timestamps
- **Statistics Dashboard**: Real-time progress tracking
- **Delete Workouts**: Remove unwanted entries

### 👤 User Profile
- **Profile Management**: Edit personal information
- **Achievements System**: Unlock badges for milestones
- **Fitness Goals**: Set and track personal objectives
- **Progress Visualization**: Journey stats and motivation

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Demo Login

For testing purposes, you can use **any email and password** to login. The authentication system uses mock JWT tokens for demonstration.

## 📖 Usage Guide

### First Time Users
1. **Register**: Create an account on the registration page
2. **Login**: Sign in with your credentials
3. **Explore**: Navigate through Dashboard, Workouts, and Profile pages

### Adding Workouts
1. Go to **Workouts** page
2. Click **"Add Workout"** button
3. Select workout type from dropdown or click on workout type cards
4. Enter duration and calories
5. Submit to add to your history

### Dashboard Overview
- **Stats Cards**: View total workouts, minutes, and calories
- **Recent Activity**: See your latest 3 workouts
- **Motivation Section**: Inspirational content with fitness images

### Profile Management
- **Edit Profile**: Update personal information and fitness goals
- **View Achievements**: Track your fitness milestones
- **Fitness Journey**: Visualize your progress

## 🛠️ Technical Stack

- **Frontend**: React 18 with functional components and hooks
- **Routing**: React Router v6 for multi-page navigation
- **Authentication**: JWT tokens with Context API
- **Storage**: Local Storage for data persistence
- **Styling**: Custom CSS with modern design patterns
- **Images**: Unsplash stock photos for visual appeal

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation header
│   └── ProtectedRoute.js  # Route protection
├── contexts/
│   └── AuthContext.js     # Authentication state management
├── pages/
│   ├── Login.js           # Login page
│   ├── Register.js        # Registration page
│   ├── Dashboard.js       # Main dashboard
│   ├── Workouts.js        # Workout management
│   └── Profile.js         # User profile
├── App.js                 # Main app with routing
├── index.js              # App entry point
└── index.css             # Global styles
```

## 🔒 Security Features

- **JWT Token Validation**: Secure authentication flow
- **Protected Routes**: Unauthorized access prevention
- **Token Persistence**: Secure storage in localStorage
- **Auto-logout**: Session management

## 🎯 Key Improvements Over MVP

1. **Authentication**: Complete user management system
2. **Multi-page Structure**: Organized, scalable architecture
3. **Visual Appeal**: Professional design with stock images
4. **Enhanced UX**: Smooth navigation and interactions
5. **Data Management**: Persistent storage across sessions
6. **Mobile Optimization**: Responsive design for all devices

## 🚀 Future Enhancements

- **Backend Integration**: Real API with database
- **Social Features**: Share workouts and compete with friends
- **Advanced Analytics**: Charts and detailed progress tracking
- **Workout Plans**: Pre-built routines and programs
- **Nutrition Tracking**: Meal logging and calorie counting
- **Wearable Integration**: Sync with fitness devices

## 🤝 Contributing

This is a demonstration project showcasing modern React development practices including authentication, routing, and responsive design.

---

**Built with ❤️ using React, JWT Authentication, and Modern Web Technologies**
