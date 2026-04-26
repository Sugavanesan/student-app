import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainStackParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import AddStudentScreen from '../screens/AddStudentScreen';
import SelectLocationScreen from '../screens/SelectLocationScreen';
import ViewStudentsScreen from '../screens/ViewStudentsScreen';
import MapViewScreen from '../screens/MapViewScreen';
import StudentDetailScreen from '../screens/StudentDetailScreen';
import LogoutScreen from '../screens/LogoutScreen';
import Colors from '../utils/Colors';

const Stack = createNativeStackNavigator<MainStackParamList>();

const MainStack: React.FC = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: Colors.accent },
      headerTintColor: Colors.white,
      headerTitleStyle: { fontWeight: '700' },
      headerBackTitleVisible: false,
    }}>
    <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
    <Stack.Screen
      name="AddStudent"
      component={AddStudentScreen}
      options={{ title: 'Add Data' }}
    />
    <Stack.Screen
      name="SelectLocation"
      component={SelectLocationScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="ViewStudents"
      component={ViewStudentsScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="MapView"
      component={MapViewScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="StudentDetail"
      component={StudentDetailScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="Logout"
      component={LogoutScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

export default MainStack;
