import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Profile from './screens/Profile';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Profile />
    </SafeAreaProvider>
  );
}
