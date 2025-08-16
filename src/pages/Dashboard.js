import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getUserData } from '../utils/userStorage';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    if (!user?.email) return;
    
    // Load workouts from user-specific storage
    const savedWorkouts = getUserData('fittracker_workouts', user.email);
    if (savedWorkouts) {
      setWorkouts(savedWorkouts);
    }
    
    // Set up interval to refresh data periodically
    const interval = setInterval(() => {
      const updatedWorkouts = getUserData('fittracker_workouts', user.email);
      if (updatedWorkouts) {
        setWorkouts(updatedWorkouts);
      }
    }, 5000); // Update every 5 seconds
    
    return () => clearInterval(interval);
  }, [user?.email]);

  const totalWorkouts = workouts.length;
  const totalDuration = workouts.reduce((sum, workout) => sum + workout.duration, 0);
  const totalCalories = workouts.reduce((sum, workout) => sum + workout.calories, 0);
  const recentWorkouts = workouts.slice(-3).reverse();

  // Calculate dynamic stats based on actual data
  const calculateDaysActive = () => {
    if (workouts.length === 0) return 0;
    // Get unique dates from all workouts, filter out invalid dates
    const validDates = workouts
      .map(w => w.date)
      .filter(date => date && date.trim() !== '')
      .map(date => {
        // Normalize date format to YYYY-MM-DD
        const d = new Date(date);
        return d.toISOString().split('T')[0];
      });
    
    const uniqueDates = [...new Set(validDates)];
    return uniqueDates.length;
  };


  const getGoalsAchieved = () => {
    if (!user?.email) return 0;
    
    // Read goals achieved count directly from localStorage (set by Goals page)
    const goalsAchieved = getUserData('fittracker_goals_achieved', user.email);
    return goalsAchieved ? parseInt(goalsAchieved) : 0;
  };

  const daysActive = calculateDaysActive();
  const goalsAchieved = getGoalsAchieved();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="header-content">
          <div className="header-text">
            <h1>{getGreeting()}, {user?.name}! 👋</h1>
            <p>Here's your fitness overview</p>
          </div>
          <div className="header-image">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop" 
              alt="Fitness motivation" 
              className="motivation-image"
            />
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🏃‍♂️</div>
          <div className="stat-info">
            <h3>{totalWorkouts}</h3>
            <p>Total Workouts</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <div className="stat-info">
            <h3>{totalDuration}</h3>
            <p>Minutes Exercised</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔥</div>
          <div className="stat-info">
            <h3>{totalCalories}</h3>
            <p>Calories Burned</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-info">
            <h3>{workouts.length > 0 ? Math.round(totalCalories / totalWorkouts) : 0}</h3>
            <p>Avg Calories/Workout</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="dashboard-section">
        <h2>Recent Activity</h2>
        {recentWorkouts.length > 0 ? (
          <div className="recent-workouts">
            {recentWorkouts.map((workout) => (
              <div key={workout.id} className="recent-workout-card">
                <div className="workout-icon">💪</div>
                <div className="workout-details">
                  <h3>{workout.name}</h3>
                  <p>{workout.date}</p>
                </div>
                <div className="workout-stats">
                  <span>{workout.duration} min</span>
                  <span>{workout.calories} cal</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop" 
              alt="Start working out" 
              className="empty-image"
            />
            <h3>No workouts yet!</h3>
            <p>Start your fitness journey by adding your first workout.</p>
          </div>
        )}
      </div>

      {/* Fitness Journey Stats */}
      <div className="dashboard-section">
        <h2>📊 Your Fitness Journey</h2>
        <div className="journey-stats">
          <div className="journey-stat">
            <span className="stat-number">{daysActive}</span>
            <span className="stat-label">Days Active</span>
          </div>
          <div className="journey-stat">
            <span className="stat-number">{goalsAchieved}</span>
            <span className="stat-label">Goals Achieved</span>
          </div>
        </div>
      </div>

      {/* Motivation Section */}
      <div className="motivation-section">
        <div className="motivation-card">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop" 
            alt="Fitness motivation" 
            className="motivation-bg"
          />
          <div className="motivation-content">
            <h3>💪 Stay Motivated!</h3>
            <p>"The only bad workout is the one that didn't happen."</p>
            <button 
              className="motivation-btn"
              onClick={() => navigate('/workouts')}
            >
              Add Today's Workout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
