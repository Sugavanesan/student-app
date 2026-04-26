import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/hooks/useAuth';
import RootNavigator from './src/navigation/RootNavigator';

const App: React.FC = () => (
  <SafeAreaProvider>
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  </SafeAreaProvider>
);

export default App;
