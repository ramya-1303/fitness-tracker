import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getUserData, saveUserData } from '../utils/userStorage';

const Workouts = () => {
  const { user } = useAuth();
  const [workouts, setWorkouts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Cardio',
    duration: '',
    calories: ''
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!user?.email) return;
    const savedWorkouts = getUserData('fittracker_workouts', user.email);
    if (savedWorkouts) {
      setWorkouts(savedWorkouts);
    }
  }, [user?.email]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.name && formData.type && formData.duration && formData.calories) {
      const newWorkout = {
        id: Date.now(),
        name: formData.name,
        type: formData.type,
        duration: parseInt(formData.duration),
        calories: parseInt(formData.calories),
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      const updatedWorkouts = [...workouts, newWorkout];
      setWorkouts(updatedWorkouts);
      saveUserData('fittracker_workouts', updatedWorkouts, user.email);
      
      setFormData({ name: '', type: 'Cardio', duration: '', calories: '' });
      setShowForm(false);
    }
  };

  const deleteWorkout = (id) => {
    const updatedWorkouts = workouts.filter(workout => workout.id !== id);
    setWorkouts(updatedWorkouts);
    saveUserData('fittracker_workouts', updatedWorkouts, user.email);
  };

  const workoutTypes = [
    { name: 'Running', icon: '🏃‍♂️', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=300&h=200&fit=crop' },
    { name: 'Weight Training', icon: '🏋️‍♂️', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=300&h=200&fit=crop' },
    { name: 'Yoga', icon: '🧘‍♀️', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop' },
    { name: 'Cycling', icon: '🚴‍♂️', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop' },
    { name: 'Swimming', icon: '🏊‍♂️', image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=300&h=200&fit=crop' },
    { name: 'HIIT', icon: '💥', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop' }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>💪 My Workouts</h1>
        <p>Track and manage your fitness activities</p>
        <button 
          className="primary-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '❌ Cancel' : '➕ Add Workout'}
        </button>
      </div>

      {/* Workout Form */}
      {showForm && (
        <div className="workout-form-container">
          <div className="form-card">
            <h2>Add New Workout</h2>
            <form className="workout-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Workout Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., Morning Run, Push-ups"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="type">Workout Type</label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="Cardio">🏃 Cardio</option>
                  <option value="Strength Training">💪 Strength Training</option>
                  <option value="Yoga">🧘 Yoga</option>
                  <option value="HIIT">⚡ HIIT</option>
                  <option value="Swimming">🏊 Swimming</option>
                  <option value="Cycling">🚴 Cycling</option>
                  <option value="Pilates">🤸 Pilates</option>
                  <option value="Boxing">🥊 Boxing</option>
                  <option value="Dance">💃 Dance</option>
                  <option value="Sports">⚽ Sports</option>
                  <option value="Walking">🚶 Walking</option>
                  <option value="Other">🎯 Other</option>
                </select>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="duration">Duration (minutes)</label>
                  <input
                    type="number"
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="30"
                    min="1"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="calories">Calories Burned</label>
                  <input
                    type="number"
                    id="calories"
                    name="calories"
                    value={formData.calories}
                    onChange={handleInputChange}
                    placeholder="250"
                    min="1"
                    required
                  />
                </div>
              </div>
              
              <button type="submit" className="submit-btn">
                Add Workout
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Workout Types Grid */}
      <div className="workout-types-section">
        <h2>Popular Workout Types</h2>
        <div className="workout-types-grid">
          {workoutTypes.map((type) => (
            <div 
              key={type.name} 
              className="workout-type-card"
              onClick={() => {
                setFormData(prev => ({ ...prev, name: type.name }));
                setShowForm(true);
              }}
            >
              <img src={type.image} alt={type.name} className="workout-type-image" />
              <div className="workout-type-content">
                <span className="workout-type-icon">{type.icon}</span>
                <h3>{type.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Workout History */}
      <div className="workouts-section">
        <h2>Workout History ({workouts.length})</h2>
        {workouts.length === 0 ? (
          <div className="empty-state">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop" 
              alt="Start working out" 
              className="empty-image"
            />
            <h3>No workouts logged yet!</h3>
            <p>Start by adding your first workout above.</p>
          </div>
        ) : (
          <div className="workouts-grid">
            {workouts.map((workout) => (
              <div key={workout.id} className="workout-card">
                <div className="workout-card-header">
                  <div className="workout-info">
                    <h3>{workout.name}</h3>
                    <p>{workout.date} at {workout.time}</p>
                  </div>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteWorkout(workout.id)}
                  >
                    🗑️
                  </button>
                </div>
                <div className="workout-stats">
                  <div className="stat">
                    <span className="stat-value">{workout.duration}</span>
                    <span className="stat-label">Minutes</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{workout.calories}</span>
                    <span className="stat-label">Calories</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Workouts;
