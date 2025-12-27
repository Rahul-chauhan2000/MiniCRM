import React from 'react';
import { LeadProvider } from './src/context/LeadContext';
import AppNavigator from './src/navigation/AppNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <SafeAreaProvider>
      <LeadProvider>
        <AppNavigator />
        <StatusBar style="auto" />
      </LeadProvider>
    </SafeAreaProvider>
  );
}
