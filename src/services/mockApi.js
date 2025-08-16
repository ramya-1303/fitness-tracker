// Mock API service for realistic data flow simulation
class MockApiService {
  constructor() {
    this.baseDelay = 500; // Simulate network delay
  }

  // Simulate API delay
  delay(ms = this.baseDelay) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Mock user authentication
  async authenticateUser(email, password) {
    await this.delay();
    
    // Simulate authentication logic
    if (email && password) {
      const user = {
        id: Date.now(),
        email: email,
        name: email.split('@')[0],
        avatar: `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face`,
        joinDate: new Date().toISOString(),
        preferences: {
          units: 'metric',
          theme: 'light',
          notifications: true
        }
      };

      const token = btoa(JSON.stringify({
        userId: user.id,
        email: user.email,
        exp: Date.now() + (24 * 60 * 60 * 1000)
      }));

      return {
        success: true,
        user,
        token,
        message: 'Authentication successful'
      };
    }

    return {
      success: false,
      message: 'Invalid credentials'
    };
  }

  // Mock workout data sync
  async syncWorkouts(workouts) {
    await this.delay(300);
    
    // Simulate server processing
    const processedWorkouts = workouts.map(workout => ({
      ...workout,
      synced: true,
      syncedAt: new Date().toISOString(),
      serverId: `srv_${workout.id}`
    }));

    return {
      success: true,
      data: processedWorkouts,
      message: 'Workouts synced successfully'
    };
  }

  // Mock fitness insights generation
  async generateInsights(workouts) {
    await this.delay(800);

    const insights = {
      weeklyTrend: this.calculateWeeklyTrend(workouts),
      recommendations: this.generateRecommendations(workouts),
      achievements: this.checkAchievements(workouts),
      healthScore: this.calculateHealthScore(workouts)
    };

    return {
      success: true,
      data: insights,
      generatedAt: new Date().toISOString()
    };
  }

  // Mock goal tracking
  async updateGoalProgress(goals, workouts) {
    await this.delay(200);

    const progress = Object.keys(goals).reduce((acc, goalType) => {
      acc[goalType] = {
        target: goals[goalType],
        current: this.calculateCurrentProgress(goalType, workouts),
        percentage: Math.min((this.calculateCurrentProgress(goalType, workouts) / goals[goalType]) * 100, 100)
      };
      return acc;
    }, {});

    return {
      success: true,
      data: progress,
      updatedAt: new Date().toISOString()
    };
  }

  // Mock social features
  async getLeaderboard() {
    await this.delay(600);

    const mockUsers = [
      { name: 'Alex Johnson', calories: 2450, workouts: 12, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face' },
      { name: 'Sarah Chen', calories: 2200, workouts: 10, avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face' },
      { name: 'Mike Rodriguez', calories: 1980, workouts: 9, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face' },
      { name: 'Emma Wilson', calories: 1750, workouts: 8, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face' }
    ];

    return {
      success: true,
      data: mockUsers,
      period: 'weekly'
    };
  }

  // Helper methods for calculations
  calculateWeeklyTrend(workouts) {
    const thisWeek = this.getThisWeekWorkouts(workouts);
    const lastWeek = this.getLastWeekWorkouts(workouts);
    
    const thisWeekCalories = thisWeek.reduce((sum, w) => sum + w.calories, 0);
    const lastWeekCalories = lastWeek.reduce((sum, w) => sum + w.calories, 0);
    
    const trend = lastWeekCalories > 0 ? ((thisWeekCalories - lastWeekCalories) / lastWeekCalories) * 100 : 0;
    
    return {
      direction: trend > 0 ? 'up' : trend < 0 ? 'down' : 'stable',
      percentage: Math.abs(trend).toFixed(1),
      thisWeek: thisWeekCalories,
      lastWeek: lastWeekCalories
    };
  }

  generateRecommendations(workouts) {
    const recommendations = [];
    
    if (workouts.length === 0) {
      recommendations.push({
        type: 'getting_started',
        title: 'Start Your Fitness Journey',
        message: 'Log your first workout to begin tracking your progress!',
        priority: 'high'
      });
    } else {
      const avgCalories = workouts.reduce((sum, w) => sum + w.calories, 0) / workouts.length;
      
      if (avgCalories < 200) {
        recommendations.push({
          type: 'intensity',
          title: 'Increase Workout Intensity',
          message: 'Try adding more challenging exercises to burn more calories.',
          priority: 'medium'
        });
      }
      
      const uniqueDays = [...new Set(workouts.map(w => w.date))].length;
      if (uniqueDays < 3) {
        recommendations.push({
          type: 'consistency',
          title: 'Improve Consistency',
          message: 'Aim for at least 3 workout days per week for better results.',
          priority: 'high'
        });
      }
    }
    
    return recommendations;
  }

  checkAchievements(workouts) {
    const achievements = [];
    
    if (workouts.length >= 1) {
      achievements.push({
        id: 'first_workout',
        title: 'First Steps',
        description: 'Completed your first workout',
        icon: '🎯',
        unlockedAt: workouts[0].date
      });
    }
    
    if (workouts.length >= 10) {
      achievements.push({
        id: 'ten_workouts',
        title: 'Dedicated Athlete',
        description: 'Completed 10 workouts',
        icon: '🏆',
        unlockedAt: workouts[9].date
      });
    }
    
    const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);
    if (totalCalories >= 1000) {
      achievements.push({
        id: 'calorie_burner',
        title: 'Calorie Crusher',
        description: 'Burned 1000+ calories total',
        icon: '🔥',
        unlockedAt: new Date().toLocaleDateString()
      });
    }
    
    return achievements;
  }

  calculateHealthScore(workouts) {
    if (workouts.length === 0) return 0;
    
    const consistency = Math.min([...new Set(workouts.map(w => w.date))].length * 10, 40);
    const intensity = Math.min((workouts.reduce((sum, w) => sum + w.calories, 0) / workouts.length) / 5, 30);
    const frequency = Math.min(workouts.length * 2, 30);
    
    return Math.round(consistency + intensity + frequency);
  }

  calculateCurrentProgress(goalType, workouts) {
    const thisWeek = this.getThisWeekWorkouts(workouts);
    
    switch (goalType) {
      case 'weeklyWorkouts':
        return thisWeek.length;
      case 'weeklyCalories':
        return thisWeek.reduce((sum, w) => sum + w.calories, 0);
      case 'weeklyDuration':
        return thisWeek.reduce((sum, w) => sum + w.duration, 0);
      case 'dailySteps':
        return Math.floor(Math.random() * 12000) + 3000; // Mock steps
      default:
        return 0;
    }
  }

  getThisWeekWorkouts(workouts) {
    const now = new Date();
    const weekStart = new Date(now.setDate(now.getDate() - now.getDay()));
    
    return workouts.filter(workout => {
      const workoutDate = new Date(workout.date);
      return workoutDate >= weekStart;
    });
  }

  getLastWeekWorkouts(workouts) {
    const now = new Date();
    const thisWeekStart = new Date(now.setDate(now.getDate() - now.getDay()));
    const lastWeekStart = new Date(thisWeekStart.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    return workouts.filter(workout => {
      const workoutDate = new Date(workout.date);
      return workoutDate >= lastWeekStart && workoutDate < thisWeekStart;
    });
  }
}

const mockApiService = new MockApiService();
export default mockApiService;
