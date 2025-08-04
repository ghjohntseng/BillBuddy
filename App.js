import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import AddBillScreen from './screens/AddBillScreen';
import BillListScreen from './screens/BillListScreen';
import SummaryScreen from './screens/SummaryScreen';
import BillDetailScreen from './screens/BillDetailScreen';
import EditBillScreen from './screens/EditBillScreen';  // ✅ 引入 EditBillScreen
import PeopleScreen from './screens/PeopleScreen';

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
          else if (route.name === 'People') iconName = 'settings';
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
  return (
    <NavigationContainer>
      <Stack.Navigator>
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
          component={EditBillScreen} // ✅ 加入 EditBill 页面
          options={{ title: 'Edit Bill' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}