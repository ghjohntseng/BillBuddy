// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import EventsScreen from './screens/EventsScreen';
import AddBillScreen from './screens/AddBillScreen';
import BillListScreen from './screens/BillListScreen';
import SummaryScreen from './screens/SummaryScreen';
import PeopleScreen from './screens/PeopleScreen';
import BillDetailScreen from './screens/BillDetailScreen';
import EditBillScreen from './screens/EditBillScreen';

import { LightTheme, DarkThemeCustom } from './constants/theme';
import { EventProvider } from './utils/EventContext'; // ✅ 注入 Provider

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Bills') iconName = 'list';
          else if (route.name === 'Add') iconName = 'add';
          else if (route.name === 'Summary') iconName = 'calculator';
          else if (route.name === 'People') iconName = 'people';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Bills" component={BillListScreen} />
      <Tab.Screen name="Add" component={AddBillScreen} />
      <Tab.Screen name="Summary" component={SummaryScreen} />
      <Tab.Screen name="People" component={PeopleScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const colorScheme = useColorScheme();

  return (
    <EventProvider>
      <NavigationContainer theme={colorScheme === 'dark' ? DarkThemeCustom : LightTheme}>
        <Stack.Navigator>
          <Stack.Screen
            name="Events"
            component={EventsScreen}
            options={{ title: 'Select Event', headerShown: true }}
          />
          <Stack.Screen
            name="Home"
            component={TabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="BillDetail"
            component={BillDetailScreen}
            options={{ title: 'Bill Details' }}
          />
          <Stack.Screen
            name="EditBill"
            component={EditBillScreen}
            options={{ title: 'Edit Bill' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </EventProvider>
  );
}