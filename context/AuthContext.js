import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 创建认证上下文
export const AuthContext = createContext();

// 认证提供者组件
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // 存储所有用户数据
  const [users, setUsers] = useState([]);

  // 从本地存储加载数据
  useEffect(() => {
    loadAuthData();
  }, []);

  // 加载认证数据
  const loadAuthData = async () => {
    try {
      const authData = await AsyncStorage.getItem('authData');
      const usersData = await AsyncStorage.getItem('users');

      if (authData) {
        setCurrentUser(JSON.parse(authData));
      }

      if (usersData) {
        setUsers(JSON.parse(usersData));
      }
    } catch (error) {
      console.error('Error loading auth data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 保存认证数据
  const saveAuthData = async () => {
    try {
      if (currentUser) {
        await AsyncStorage.setItem('authData', JSON.stringify(currentUser));
      } else {
        await AsyncStorage.removeItem('authData');
      }
      await AsyncStorage.setItem('users', JSON.stringify(users));
    } catch (error) {
      console.error('Error saving auth data:', error);
    }
  };

  // 当数据变化时保存
  useEffect(() => {
    if (!isLoading) {
      saveAuthData();
    }
  }, [currentUser, users, isLoading]);

  // 注册新用户
  const register = (username, password) => {
    // 检查用户名是否已存在
    if (users.some(user => user.username === username)) {
      return false; // 用户名已存在
    }

    const newUser = {
      id: Date.now().toString(),
      username,
      password, // 注意：实际应用中应该加密存储密码
      createdAt: new Date().toISOString()
    };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  // 用户登录
  const login = (username, password) => {
    const user = users.find(user => user.username === username && user.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  // 用户登出
  const logout = () => {
    setCurrentUser(null);
  };

  // 上下文值
  const value = {
    currentUser,
    isLoading,
    register,
    login,
    logout,
    users
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
