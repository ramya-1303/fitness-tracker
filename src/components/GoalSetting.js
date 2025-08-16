import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getUserData, saveUserData } from '../utils/userStorage';

const GoalSetting = () => {
  const { user } = useAuth();
  const [goals, setGoals] = useState({
    weeklyWorkouts: 5,
    weeklyCalories: 2000,
    weeklyDuration: 300,
    dailySteps: 10000
  });
  
  const [currentProgress, setCurrentProgress] = useState({
    weeklyWorkouts: 0,
    weeklyCalories: 0,
    weeklyDuration: 0,
    dailySteps: 0
  });

  const getThisWeekWorkouts = (workouts) => {
    const now = new Date();
    const weekStart = new Date(now.setDate(now.getDate() - now.getDay()));
      
    return workouts.filter(workout => {
      const workoutDate = new Date(workout.date);
      return workoutDate >= weekStart;
    });
  };

  const updateProgress = useCallback(() => {
    if (!user?.email) return;
    
    const workouts = getUserData('fittracker_workouts', user.email) || [];
    const thisWeek = getThisWeekWorkouts(workouts);
    
    // Load saved daily steps or use mock data
    const savedSteps = getUserData('fittracker_daily_steps', user.email);
    const dailySteps = savedSteps ? parseInt(savedSteps) : Math.floor(Math.random() * 12000) + 3000;
    
    // Save daily steps if not already saved
    if (!savedSteps) {
      saveUserData('fittracker_daily_steps', dailySteps.toString(), user.email);
    }
    
    const newProgress = {
      weeklyWorkouts: thisWeek.length,
      weeklyCalories: thisWeek.reduce((sum, w) => sum + (w.calories || 0), 0),
      weeklyDuration: thisWeek.reduce((sum, w) => sum + (w.duration || 0), 0),
      dailySteps: dailySteps
    };
    
    setCurrentProgress(newProgress);
    
    // Save current progress to user-specific storage for persistence
    saveUserData('fittracker_current_progress', newProgress, user.email);
    
    // Calculate and store goals achieved count
    const currentGoals = getUserData('fittracker_goals', user.email) || goals;
    let goalsAchieved = 0;
    
    if (newProgress.weeklyWorkouts >= currentGoals.weeklyWorkouts) goalsAchieved++;
    if (newProgress.weeklyCalories >= currentGoals.weeklyCalories) goalsAchieved++;
    if (newProgress.weeklyDuration >= currentGoals.weeklyDuration) goalsAchieved++;
    if (newProgress.dailySteps >= currentGoals.dailySteps) goalsAchieved++;
    
    // Store goals achieved count in localStorage for Dashboard and Profile to read
    saveUserData('fittracker_goals_achieved', goalsAchieved.toString(), user.email);
  }, [user?.email, goals]);

  useEffect(() => {
    if (!user?.email) return;
    
    // Load goals from user-specific storage
    const savedGoals = getUserData('fittracker_goals', user.email);
    if (savedGoals) {
      setGoals(savedGoals);
    }

    // Load saved progress first, then calculate fresh progress
    const savedProgress = getUserData('fittracker_current_progress', user.email);
    if (savedProgress) {
      setCurrentProgress(savedProgress);
    }

    // Calculate and update current progress
    updateProgress();
  }, [user?.email, updateProgress]);



  const handleGoalChange = (goalType, value) => {
    const newGoals = { ...goals, [goalType]: parseInt(value) };
    setGoals(newGoals);
    saveUserData('fittracker_goals', newGoals, user.email);
    
    // Recalculate goals achieved when goals change
    updateProgress();
  };

  const getProgressPercentage = (current, goal) => {
    return Math.min((current / goal) * 100, 100);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 100) return '#10b981';
    if (percentage >= 75) return '#f59e0b';
    if (percentage >= 50) return '#3b82f6';
    return '#ef4444';
  };

  const goalItems = [
    {
      key: 'weeklyWorkouts',
      icon: '🏃‍♂️',
      title: 'Weekly Workouts',
      unit: 'workouts',
      current: currentProgress.weeklyWorkouts,
      goal: goals.weeklyWorkouts
    },
    {
      key: 'weeklyCalories',
      icon: '🔥',
      title: 'Weekly Calories',
      unit: 'calories',
      current: currentProgress.weeklyCalories,
      goal: goals.weeklyCalories
    },
    {
      key: 'weeklyDuration',
      icon: '⏱️',
      title: 'Weekly Duration',
      unit: 'minutes',
      current: currentProgress.weeklyDuration,
      goal: goals.weeklyDuration
    },
    {
      key: 'dailySteps',
      icon: '👟',
      title: 'Daily Steps',
      unit: 'steps',
      current: currentProgress.dailySteps,
      goal: goals.dailySteps
    }
  ];

  return (
    <div className="goals-container">
      <h2>🎯 Goals & Progress</h2>
      
      <div className="goals-grid">
        {goalItems.map((item) => {
          const percentage = getProgressPercentage(item.current, item.goal);
          const progressColor = getProgressColor(percentage);
          
          return (
            <div key={item.key} className="goal-card">
              <div className="goal-header">
                <span className="goal-icon">{item.icon}</span>
                <h3>{item.title}</h3>
              </div>
              
              <div className="goal-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${percentage}%`,
                      backgroundColor: progressColor
                    }}
                  ></div>
                </div>
                <div className="progress-text">
                  <span className="current">{item.current}</span>
                  <span className="separator">/</span>
                  <span className="target">{item.goal}</span>
                  <span className="unit">{item.unit}</span>
                </div>
                <div className="progress-percentage">
                  {Math.round(percentage)}% Complete
                </div>
              </div>

              <div className="goal-input">
                <label htmlFor={item.key}>Set Goal:</label>
                <input
                  type="number"
                  id={item.key}
                  value={item.goal}
                  onChange={(e) => handleGoalChange(item.key, e.target.value)}
                  min="1"
                />
              </div>

              {percentage >= 100 && (
                <div className="goal-achieved">
                  🎉 Goal Achieved!
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="motivation-tips">
        <h3>💡 Tips for Success</h3>
        <div className="tips-grid">
          <div className="tip-card">
            <span className="tip-icon">🎯</span>
            <p>Set realistic, achievable goals that challenge you without overwhelming you.</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">📅</span>
            <p>Break down weekly goals into daily targets for better consistency.</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🏆</span>
            <p>Celebrate small wins along the way to stay motivated.</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">📈</span>
            <p>Track your progress regularly and adjust goals as needed.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalSetting;
