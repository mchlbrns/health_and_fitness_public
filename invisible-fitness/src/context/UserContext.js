import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    persona: 'Novice',
    xp: 0,
    level: 1,
    streak: 0,
    missionsCompleted: 0,
  });

  const addXp = (amount) => {
    setUser(prev => {
      const newXp = prev.xp + amount;
      const nextLevelXp = prev.level * 100;
      let newLevel = prev.level;
      if (newXp >= nextLevelXp) {
        newLevel += 1; // Simple leveling logic
      }
      return { ...prev, xp: newXp, level: newLevel };
    });
  };

  const completeMission = () => {
    setUser(prev => ({
      ...prev,
      missionsCompleted: prev.missionsCompleted + 1,
      streak: prev.streak + 1
    }));
    addXp(50);
  };

  return (
    <UserContext.Provider value={{ user, setUser, addXp, completeMission }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
