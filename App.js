import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HabitProvider } from './context/HabitContext';
import AppNavigation from './navigation/AppNavigation';

export default function App() {
  return (
    <SafeAreaProvider>
      <HabitProvider>
        <AppNavigation />
      </HabitProvider>
    </SafeAreaProvider>
  );
}