import React, { useState } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TripProvider } from './src/context/TripContext';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './src/screens/HomeScreen';
import NewTripScreen from './src/screens/NewTripScreen';
import TripDetailScreen from './src/screens/TripDetailScreen';
import AccountScreen from './src/screens/AccountScreen';
import LoginScreen from './src/screens/LoginScreen';
import HamburgerMenu from './src/components/HamburgerMenu';

const Tab = createBottomTabNavigator();
const HomeStackNavigator = createNativeStackNavigator();
const RootStackNavigator = createNativeStackNavigator();

const THEME = {
  headerBg: '#2D1810',      // Deep espresso brown
  headerText: '#FFFFFF',
  accent: '#9A3412',        // Warm rust/amber
  tabBarBg: '#FFFDF8',      // Warm aesthetic cream
  tabBarBorder: '#EFE2CE',
  activeTab: '#9A3412',
  inactiveTab: '#A8998C',
};

function HomeStack({ onLogout }) {
  return (
    <HomeStackNavigator.Navigator screenOptions={{ 
      headerStyle: { backgroundColor: THEME.headerBg }, 
      headerTintColor: THEME.headerText,
      headerTitleStyle: { fontWeight: '700', letterSpacing: 0.5 },
      headerBackTitleVisible: false,
      headerRight: () => <HamburgerMenu onLogout={onLogout} />
    }}>
      <HomeStackNavigator.Screen 
        name="HomeList" 
        component={HomeScreen} 
        options={{ title: 'Together We Go' }} 
      />
      <HomeStackNavigator.Screen 
        name="TripDetails" 
        component={TripDetailScreen} 
        options={{ headerShown: false }} 
      />
    </HomeStackNavigator.Navigator>
  );
}

function MainTabs({ onLogout }) {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerStyle: { backgroundColor: THEME.headerBg, shadowColor: 'transparent', elevation: 0 },
      headerTintColor: THEME.headerText,
      headerTitleStyle: { fontWeight: '700', letterSpacing: 0.5 },
      tabBarActiveTintColor: THEME.activeTab,
      tabBarInactiveTintColor: THEME.inactiveTab,
      tabBarStyle: { 
        backgroundColor: THEME.tabBarBg, 
        borderTopColor: THEME.tabBarBorder, 
        borderTopWidth: 1,
        paddingBottom: Platform.OS === 'ios' ? 20 : 6, 
        height: Platform.OS === 'ios' ? 80 : 62 
      },
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;
        if (route.name === 'ExploreTab') iconName = focused ? 'compass' : 'compass-outline';
        else if (route.name === 'NewTrip') iconName = focused ? 'add-circle' : 'add-circle-outline';
        return <Ionicons name={iconName} size={size} color={color} />;
      },
    })}>
      <Tab.Screen 
        name="Home" 
        options={{ headerShown: false, tabBarLabel: 'Explore' }}
      >
        {() => <HomeStack onLogout={onLogout} />}
      </Tab.Screen>
      <Tab.Screen 
        name="NewTrip" 
        component={NewTripScreen} 
        options={{ 
          title: 'Plan New Adventure', 
          tabBarLabel: 'Plan Trip', 
          headerRight: () => <HamburgerMenu onLogout={onLogout} /> 
        }} 
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <TripProvider>
      <View style={styles.container}>
        <View style={styles.mobileShell}>
          
          {!isLoggedIn ? (
            <LoginScreen onLogin={() => setIsLoggedIn(true)} />
          ) : (
            <NavigationContainer>
              <RootStackNavigator.Navigator screenOptions={{ headerShown: false }}>
                <RootStackNavigator.Screen name="MainTabs">
                  {() => <MainTabs onLogout={() => setIsLoggedIn(false)} />}
                </RootStackNavigator.Screen>
                <RootStackNavigator.Screen 
                  name="Account" 
                  component={AccountScreen} 
                  options={{ 
                    animation: 'slide_from_right'
                  }} 
                />
              </RootStackNavigator.Navigator>
            </NavigationContainer>
          )}
          
          <StatusBar style="light" />
        </View>
      </View>
    </TripProvider>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#E5DDCF' // Elegant neutral desktop background
  },
  mobileShell: {
    flex: 1, 
    width: '100%', 
    maxWidth: 480, 
    alignSelf: 'center', 
    backgroundColor: '#FAF6EE',
    shadowColor: '#2D1810', 
    shadowOffset: { width: 0, height: 10 }, 
    shadowOpacity: 0.15, 
    shadowRadius: 25, 
    elevation: 8,
    ...(Platform.OS === 'web' && { height: '100vh', overflow: 'hidden' }),
  }
});
