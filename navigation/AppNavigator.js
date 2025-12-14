import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Text } from 'react-native';
import Header from '../components/Header';

import Home from '../screens/Home';
import MyNetwork from '../screens/MyNetwork';
import Notifications from '../screens/Notifications';
import Jobs from '../screens/Jobs';

const Tab = createBottomTabNavigator();

function TabIcon({ emoji }) {
  return <Text style={{ fontSize: 24 }}>{emoji}</Text>;
}
  
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          header: () => <Header />,
          tabBarActiveTintColor: '#000000',
          tabBarInactiveTintColor: '#666666',
          tabBarStyle: {
            backgroundColor: '#ffffff',
            borderTopWidth: 1,
            borderTopColor: '#e9ecef',
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 5,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '400',
            marginTop: 4,
          },
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={Home}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} />
          }}
        />
        <Tab.Screen 
          name="MyNetwork" 
          component={MyNetwork}
          options={{
            tabBarLabel: 'My Network',
            tabBarIcon: ({ focused }) => <TabIcon emoji="👥" focused={focused} />
          }}
        />
        <Tab.Screen 
          name="Notifications" 
          component={Notifications}
          options={{
            tabBarLabel: 'Notifications',
            tabBarIcon: ({ focused }) => <TabIcon emoji="🔔" focused={focused} />
          }}
        />
        <Tab.Screen 
          name="Jobs" 
          component={Jobs}
          options={{
            tabBarLabel: 'Jobs',
            tabBarIcon: ({ focused }) => <TabIcon emoji="💼" focused={focused} />
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

