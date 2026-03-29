import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from './AuthContext';

// 创建上下文
export const HabitContext = createContext();

// 上下文提供者组件
export const HabitProvider = ({ children }) => {
  const { currentUser, isLoading: isAuthLoading } = useContext(AuthContext);
  const [habits, setHabits] = useState([]);
  const [completedHabits, setCompletedHabits] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // 从本地存储加载数据
  useEffect(() => {
    if (!isAuthLoading && currentUser) {
      loadData();
    } else if (!currentUser) {
      // 当用户未登录时，清空数据
      setHabits([]);
      setCompletedHabits({});
      setIsLoading(false);
    }
  }, [currentUser, isAuthLoading]);

  // 加载数据
  const loadData = async () => {
    if (!currentUser) return;

    try {
      const habitsData = await AsyncStorage.getItem(`habits_${currentUser.id}`);
      const completedData = await AsyncStorage.getItem(`completedHabits_${currentUser.id}`);

      if (habitsData) {
        setHabits(JSON.parse(habitsData));
      } else {
        setHabits([]);
      }

      if (completedData) {
        setCompletedHabits(JSON.parse(completedData));
      } else {
        setCompletedHabits({});
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 保存数据
  const saveData = async () => {
    if (!currentUser) return;

    try {
      await AsyncStorage.setItem(`habits_${currentUser.id}`, JSON.stringify(habits));
      await AsyncStorage.setItem(`completedHabits_${currentUser.id}`, JSON.stringify(completedHabits));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  // 当数据变化时保存
  useEffect(() => {
    if (!isLoading && currentUser) {
      saveData();
    }
  }, [habits, completedHabits, isLoading, currentUser]);

  // 创建习惯
  const createHabit = (habit) => {
    const newHabit = {
      id: Date.now().toString(),
      ...habit,
      createdAt: new Date().toISOString(),
    };
    setHabits([...habits, newHabit]);
  };

  // 更新习惯
  const updateHabit = (updatedHabit) => {
    setHabits(habits.map(habit => 
      habit.id === updatedHabit.id ? updatedHabit : habit
    ));
  };

  // 删除习惯
  const deleteHabit = (habitId) => {
    setHabits(habits.filter(habit => habit.id !== habitId));
    // 同时删除相关的完成记录
    const newCompletedHabits = { ...completedHabits };
    delete newCompletedHabits[habitId];
    setCompletedHabits(newCompletedHabits);
  };

  // 标记习惯完成
  const toggleHabitCompletion = (habitId, date) => {
    const dateKey = date.toISOString().split('T')[0];
    
    setCompletedHabits(prev => {
      const habitCompletions = prev[habitId] || {};
      const isCompleted = habitCompletions[dateKey] || false;
      
      return {
        ...prev,
        [habitId]: {
          ...habitCompletions,
          [dateKey]: !isCompleted
        }
      };
    });
  };

  // 检查习惯是否在指定日期完成
  const isHabitCompleted = (habitId, date) => {
    const dateKey = date.toISOString().split('T')[0];
    return completedHabits[habitId]?.[dateKey] || false;
  };

  // 获取习惯的连续完成天数
  const getStreakDays = (habitId) => {
    const habitCompletions = completedHabits[habitId] || {};
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateKey = checkDate.toISOString().split('T')[0];
      
      if (habitCompletions[dateKey]) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  // 获取习惯的完成率
  const getCompletionRate = (habitId) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return 0;

    const habitCompletions = completedHabits[habitId] || {};
    const completionCount = Object.values(habitCompletions).filter(Boolean).length;
    const totalDays = Math.floor((Date.now() - new Date(habit.createdAt).getTime()) / (1000 * 60 * 60 * 24)) + 1;
    
    return totalDays > 0 ? Math.round((completionCount / totalDays) * 100) : 0;
  };

  // 上下文值
  const value = {
    habits,
    completedHabits,
    isLoading,
    createHabit,
    updateHabit,
    deleteHabit,
    toggleHabitCompletion,
    isHabitCompleted,
    getStreakDays,
    getCompletionRate,
  };

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  );
};