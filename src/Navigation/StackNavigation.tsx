import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Home from '../Screen/Home';
import Login from '../Screen/Login';
import Card from '../Screen/Card';
import AllStockList from '../Screen/AllStockList';

const StackNavigation = () => {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Card" component={Card} />
        <Stack.Screen name="AllStockList" component={AllStockList} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigation;


