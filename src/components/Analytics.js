import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getUserData } from '../utils/userStorage';

const Analytics = ({ workouts = [] }) => {
  const { user } = useAuth();
  
  // Get current week's workouts for accurate weekly stats
  const getThisWeekWorkouts = () => {
    const now = new Date();
    const weekStart = new Date(now.setDate(now.getDate() - now.getDay()));
    return workouts.filter(workout => {
      const workoutDate = new Date(workout.date);
      return workoutDate >= weekStart;
    });
  };

  const thisWeekWorkouts = getThisWeekWorkouts();
  
  // Calculate weekly summary stats from this week's data
  const weeklyCalories = thisWeekWorkouts.reduce((sum, w) => sum + (w.calories || 0), 0);
  const weeklyDuration = thisWeekWorkouts.reduce((sum, w) => sum + (w.duration || 0), 0);
  const weeklyWorkouts = thisWeekWorkouts.length;
  const uniqueDays = [...new Set(thisWeekWorkouts.map(w => w.date))].length;
  
  // Get goals and daily steps for comparison
  const goals = getUserData('fittracker_goals', user?.email) || {};
  const dailySteps = parseInt(getUserData('fittracker_daily_steps', user?.email) || '0');

  // Get workout type distribution with proper validation
  const getWorkoutTypeData = () => {
    const types = {};
    workouts.forEach(workout => {
      const workoutType = workout.type || 'General Fitness';
      types[workoutType] = (types[workoutType] || 0) + 1;
    });
    return Object.entries(types).map(([type, count]) => ({
      type,
      count,
      percentage: workouts.length > 0 ? (count / workouts.length) * 100 : 0
    }));
  };

  const workoutTypeData = getWorkoutTypeData();

  return (
    <div className="analytics-container">
      <div className="analytics-grid">
        {/* Weekly Summary */}
        <div className="analytics-card summary-card">
          <h3>📊 Weekly Summary</h3>
          <div className="summary-stats">
            <div className="summary-stat">
              <span className="stat-value">{weeklyCalories}</span>
              <span className="stat-label">Total Calories</span>
              <span className="stat-goal">Goal: {goals.weeklyCalories || 0}</span>
            </div>
            <div className="summary-stat">
              <span className="stat-value">{weeklyDuration}</span>
              <span className="stat-label">Total Minutes</span>
              <span className="stat-goal">Goal: {goals.weeklyDuration || 0}</span>
            </div>
            <div className="summary-stat">
              <span className="stat-value">{weeklyWorkouts}</span>
              <span className="stat-label">Total Workouts</span>
              <span className="stat-goal">Goal: {goals.weeklyWorkouts || 0}</span>
            </div>
            <div className="summary-stat">
              <span className="stat-value">{dailySteps}</span>
              <span className="stat-label">Daily Steps</span>
              <span className="stat-goal">Goal: {goals.dailySteps || 0}</span>
            </div>
          </div>
        </div>

        {/* Workout Types Distribution */}
        <div className="analytics-card">
          <h3>💪 Workout Types</h3>
          <div className="workout-types-list">
            {workoutTypeData.length > 0 ? (
              workoutTypeData.map((item, index) => (
                <div key={index} className="workout-type-item">
                  <div className="workout-type-info">
                    <span className="workout-type-name">{item.type}</span>
                    <span className="workout-type-count">{item.count} workouts</span>
                  </div>
                  <div className="workout-type-bar">
                    <div 
                      className="workout-type-progress"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <span className="workout-type-percentage">{item.percentage.toFixed(1)}%</span>
                </div>
              ))
            ) : (
              <div className="no-data">
                <p>No workout data available</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="analytics-card">
          <h3>📈 Recent Activity</h3>
          <div className="recent-workouts">
            {workouts.slice(-5).reverse().map((workout, index) => (
              <div key={index} className="recent-workout-item">
                <div className="workout-date">{workout.date}</div>
                <div className="workout-details">
                  <span className="workout-type">{workout.type}</span>
                  <span className="workout-stats">
                    {workout.duration}min • {workout.calories} cal
                  </span>
                </div>
              </div>
            ))}
            {workouts.length === 0 && (
              <div className="no-data">
                <p>No recent workouts</p>
              </div>
            )}
          </div>
        </div>


        {/* Performance Metrics */}
        <div className="analytics-card">
          <h3>📊 Performance Metrics</h3>
          <div className="performance-metrics">
            <div className="metric-item">
              <span className="metric-label">Total Active Days</span>
              <span className="metric-value">{uniqueDays}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Average Calories per Workout</span>
              <span className="metric-value">
                {thisWeekWorkouts.length > 0 ? Math.round(weeklyCalories / thisWeekWorkouts.length) : 0}
              </span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Average Duration per Workout</span>
              <span className="metric-value">
                {thisWeekWorkouts.length > 0 ? Math.round(weeklyDuration / thisWeekWorkouts.length) : 0} min
              </span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Most Popular Workout</span>
              <span className="metric-value">
                {workoutTypeData.length > 0 
                  ? workoutTypeData.reduce((prev, current) => 
                      prev.count > current.count ? prev : current
                    ).type
                  : 'No workouts yet'
                }
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
