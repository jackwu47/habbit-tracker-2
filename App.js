import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './context/AuthContext';
import { HabitProvider } from './context/HabitContext';
import AppNavigation from './navigation/AppNavigation';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <HabitProvider>
          <AppNavigation />
        </HabitProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}