
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import TabNavigation from './TabNavigation'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from './AuthStack';
import AppStack from './AppStack';
const Stack = createNativeStackNavigator();

const RootNavigation = () => {
  const isLoggedIn=true; //from redux,Context
  return (
 <NavigationContainer>
  <Stack.Navigator screenOptions={{ headerShown: false }}>
 {isLoggedIn ? (
        <Stack.Screen name="App" component={AppStack} />
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
  </Stack.Navigator>
   
 </NavigationContainer>
  )
}

export default RootNavigation
