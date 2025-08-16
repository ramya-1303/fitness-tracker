import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getUserData } from '../utils/userStorage';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [workouts, setWorkouts] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    age: '',
    weight: '',
    height: '',
    fitnessGoal: 'weight_loss'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // In a real app, this would update the user profile via API
    localStorage.setItem('fittracker_profile', JSON.stringify(profileData));
    setIsEditing(false);
  };

  useEffect(() => {
    const savedProfile = localStorage.getItem('fittracker_profile');
    if (savedProfile) {
      setProfileData(JSON.parse(savedProfile));
    }
    
    // Load user-specific workouts
    if (user?.email) {
      const userWorkouts = getUserData('fittracker_workouts', user.email) || [];
      setWorkouts(userWorkouts);
    }
  }, [user?.email, refreshKey]);

  // Refresh data periodically to sync with goals changes
  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshKey(prev => prev + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Calculate days active (same as Dashboard)
  const calculateDaysActive = () => {
    if (!workouts.length) return 0;
    const uniqueDates = new Set();
    workouts.forEach(workout => {
      if (workout.date) {
        const date = new Date(workout.date);
        if (!isNaN(date.getTime())) {
          uniqueDates.add(date.toDateString());
        }
      }
    });
    return uniqueDates.size;
  };

  // Get goals achieved directly from localStorage (set by Goals page)
  const getGoalsAchieved = () => {
    if (!user?.email) return 0;
    
    // Read goals achieved count directly from localStorage (set by Goals page)
    const goalsAchieved = getUserData('fittracker_goals_achieved', user.email);
    return goalsAchieved ? parseInt(goalsAchieved) : 0;
  };

  // Dynamic achievements based on actual workout data
  const calculateAchievements = () => {
    const achievements = [];
    const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);
    const uniqueDates = [...new Set(workouts.map(w => w.date))];
    const totalWorkouts = workouts.length;
    
    // First workout achievement
    achievements.push({
      id: 1,
      title: 'First Workout',
      description: 'Completed your first workout',
      icon: '🎯',
      unlocked: totalWorkouts >= 1
    });
    
    // Calorie crusher achievement
    achievements.push({
      id: 2,
      title: 'Calorie Crusher',
      description: 'Burned 1000+ calories in total',
      icon: '💪',
      unlocked: totalCalories >= 1000
    });
    
    // Dedicated athlete achievement
    achievements.push({
      id: 3,
      title: 'Dedicated Athlete',
      description: 'Completed 10 workouts',
      icon: '🏆',
      unlocked: totalWorkouts >= 10
    });
    
    // Consistency champion achievement
    achievements.push({
      id: 4,
      title: 'Consistency Champion',
      description: 'Active for 7+ different days',
      icon: '🔥',
      unlocked: uniqueDates.length >= 7
    });
    
    // Endurance master achievement
    const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
    achievements.push({
      id: 5,
      title: 'Endurance Master',
      description: 'Accumulated 300+ minutes of exercise',
      icon: '⏱️',
      unlocked: totalDuration >= 300
    });
    
    return achievements;
  };

  const achievements = calculateAchievements();

  return (
    <div className="page-container">
      <div className="profile-header">
        <div className="profile-hero">
          <img 
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=400&fit=crop" 
            alt="Profile background" 
            className="profile-bg"
          />
          <div className="profile-hero-content">
            <div className="profile-avatar-section">
              <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxjaXJjbGUgY3g9Ijc1IiBjeT0iNzUiIHI9Ijc1IiBmaWxsPSIjQzRDNEM0Ii8+CjxjaXJjbGUgY3g9Ijc1IiBjeT0iNTciIHI9IjI1IiBmaWxsPSIjOEE4QThBIi8+CjxwYXRoIGQ9Ik0zMCAxMjBDMzAgMTAwIDUwIDg1IDc1IDg1Uzk1IDEwMCAxMjAgMTIwVjE1MEgzMFYxMjBaIiBmaWxsPSIjOEE4QThBIi8+Cjwvc3ZnPgo=" alt="Profile" className="profile-avatar" />
              <div className="profile-info">
                <h1>{user?.name}</h1>
                <p>{user?.email}</p>
                <span className="profile-badge">🏃‍♂️ Fitness Enthusiast</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-content">
        {/* Profile Details */}
        <div className="profile-section">
          <div className="section-header">
            <h2>👤 Profile Information</h2>
            <button 
              className="edit-btn"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? '❌ Cancel' : '✏️ Edit'}
            </button>
          </div>

          {isEditing ? (
            <form onSubmit={handleSave} className="profile-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={profileData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="age">Age</label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={profileData.age}
                    onChange={handleInputChange}
                    placeholder="25"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="weight">Weight (kg)</label>
                  <input
                    type="number"
                    id="weight"
                    name="weight"
                    value={profileData.weight}
                    onChange={handleInputChange}
                    placeholder="70"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="height">Height (cm)</label>
                  <input
                    type="number"
                    id="height"
                    name="height"
                    value={profileData.height}
                    onChange={handleInputChange}
                    placeholder="175"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="fitnessGoal">Fitness Goal</label>
                <select
                  id="fitnessGoal"
                  name="fitnessGoal"
                  value={profileData.fitnessGoal}
                  onChange={handleInputChange}
                >
                  <option value="weight_loss">🔥 Weight Loss</option>
                  <option value="muscle_gain">💪 Muscle Gain</option>
                  <option value="endurance">🏃‍♂️ Build Endurance</option>
                  <option value="general_fitness">🎯 General Fitness</option>
                </select>
              </div>

              <button type="submit" className="save-btn">
                💾 Save Changes
              </button>
            </form>
          ) : (
            <div className="profile-details">
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Age</span>
                  <span className="detail-value">{profileData.age || 'Not set'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Weight</span>
                  <span className="detail-value">{profileData.weight ? `${profileData.weight} kg` : 'Not set'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Height</span>
                  <span className="detail-value">{profileData.height ? `${profileData.height} cm` : 'Not set'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Fitness Goal</span>
                  <span className="detail-value">
                    {profileData.fitnessGoal === 'weight_loss' && '🔥 Weight Loss'}
                    {profileData.fitnessGoal === 'muscle_gain' && '💪 Muscle Gain'}
                    {profileData.fitnessGoal === 'endurance' && '🏃‍♂️ Build Endurance'}
                    {profileData.fitnessGoal === 'general_fitness' && '🎯 General Fitness'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Achievements */}
        <div className="profile-section">
          <h2>🏆 Achievements</h2>
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div 
                key={index} 
                className={`achievement-card ${achievement.earned ? 'earned' : 'locked'}`}
              >
                <div className="achievement-icon">{achievement.icon}</div>
                <div className="achievement-info">
                  <h3>{achievement.title}</h3>
                  <p>{achievement.description}</p>
                </div>
                <div className="achievement-status">
                  {achievement.earned ? '✅' : '🔒'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fitness Stats */}
        <div className="profile-section">
          <h2>📊 Fitness Journey</h2>
          <div className="fitness-journey">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=300&fit=crop" 
              alt="Fitness journey" 
              className="journey-image"
            />
            <div className="journey-content">
              <h3>Your Fitness Journey Starts Here!</h3>
              <p>Track your progress, set goals, and achieve greatness. Every workout counts!</p>
              <div className="journey-stats">
                <div className="journey-stat">
                  <span className="stat-number">{calculateDaysActive()}</span>
                  <span className="stat-label">Days Active</span>
                </div>
                <div className="journey-stat">
                  <span className="stat-number">{getGoalsAchieved()}</span>
                  <span className="stat-label">Goals Achieved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
