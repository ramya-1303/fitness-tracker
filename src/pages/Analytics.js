import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getUserData } from '../utils/userStorage';
import Analytics from '../components/Analytics';

const AnalyticsPage = () => {
  const { user } = useAuth();
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    if (!user?.email) return;
    const savedWorkouts = getUserData('fittracker_workouts', user.email);
    if (savedWorkouts) {
      setWorkouts(savedWorkouts);
    }
  }, [user?.email]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>📊 Analytics & Insights</h1>
        <p>Visualize your fitness progress with detailed charts and trends</p>
      </div>

      <Analytics workouts={workouts} />
    </div>
  );
};

export default AnalyticsPage;
