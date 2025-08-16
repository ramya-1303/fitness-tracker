// Utility functions for user-specific data storage
export const getUserStorageKey = (baseKey, userEmail) => {
  if (!userEmail) return baseKey; // Fallback for backward compatibility
  return `${baseKey}_${userEmail}`;
};

export const saveUserData = (key, data, userEmail) => {
  const storageKey = getUserStorageKey(key, userEmail);
  localStorage.setItem(storageKey, JSON.stringify(data));
};

export const getUserData = (key, userEmail) => {
  const storageKey = getUserStorageKey(key, userEmail);
  const data = localStorage.getItem(storageKey);
  return data ? JSON.parse(data) : null;
};

export const removeUserData = (key, userEmail) => {
  const storageKey = getUserStorageKey(key, userEmail);
  localStorage.removeItem(storageKey);
};

// Migration function to move existing data to user-specific keys
export const migrateUserData = (userEmail) => {
  const keysToMigrate = [
    'fittracker_workouts',
    'fittracker_goals',
    'fittracker_current_progress',
    'fittracker_daily_steps'
  ];

  keysToMigrate.forEach(key => {
    const existingData = localStorage.getItem(key);
    if (existingData && userEmail) {
      const userSpecificKey = getUserStorageKey(key, userEmail);
      // Only migrate if user-specific data doesn't already exist
      if (!localStorage.getItem(userSpecificKey)) {
        localStorage.setItem(userSpecificKey, existingData);
      }
    }
  });
};
