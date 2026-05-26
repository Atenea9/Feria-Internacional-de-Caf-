import React from 'react';
import { AppProvider, useApp } from './src/context/AppContext';
import HomeScreen from './src/screens/HomeScreen';
import RegistroScreen from './src/screens/RegistroScreen';

function RootNavigator() {
  const { state } = useApp();
  if (!state.usuario) {
    return <RegistroScreen onRegistrado={() => {}} />;
  }
  return <HomeScreen />;
}

export default function App() {
  return (
    <AppProvider>
      <RootNavigator />
    </AppProvider>
  );
}
