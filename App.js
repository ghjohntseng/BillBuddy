import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AddBillScreen from './screens/AddBillScreen';
import SummaryScreen from './screens/SummaryScreen';
import BillListScreen from './screens/BillListScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Bills" component={BillListScreen} />
        <Tab.Screen name="Add" component={AddBillScreen} />
        <Tab.Screen name="Summary" component={SummaryScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}