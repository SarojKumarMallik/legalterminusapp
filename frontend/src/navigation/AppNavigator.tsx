import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import BottomTabs from './BottomTabs';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import CreateUserScreen from '../screens/CreateUserScreen';
import AllServicesScreen from '../components/AllServicesScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Main" component={BottomTabs} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="CreateUser" component={CreateUserScreen} />
      <Stack.Screen
        name="AllServices"
        component={AllServicesScreen}
        options={{
          headerShown: true,
          title: 'All service',
          headerTintColor: '#065F46',
          headerTitleStyle: { fontWeight: '600' },
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
