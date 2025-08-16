import React from 'react';
import GoalSetting from '../components/GoalSetting';

const GoalsPage = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🎯 Goals & Progress</h1>
        <p>Set fitness goals and track your progress towards achieving them</p>
      </div>

      <GoalSetting />
    </div>
  );
};

export default GoalsPage;
