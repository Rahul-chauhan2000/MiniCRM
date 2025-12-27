import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LeadListScreen from '../screens/LeadListScreen';
import AddLeadScreen from '../screens/AddLeadScreen';
import LeadDetailScreen from '../screens/LeadDetailScreen';
import EditLeadScreen from '../screens/EditLeadScreen';
import { COLORS } from '../constants/colors';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="LeadList"
        screenOptions={{
          headerShown: false,
          headerStyle: {
            backgroundColor: COLORS.card,
          },
          headerTintColor: COLORS.text,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerShadowVisible: true, // Add shadow for card effect
        }}
      >
        <Stack.Screen 
          name="LeadList" 
          component={LeadListScreen} 
          options={{ title: 'Student Leads' }}
        />
        <Stack.Screen 
          name="AddLead" 
          component={AddLeadScreen} 
          options={{ title: 'Add New Lead', headerShown: true }}
        />
        <Stack.Screen 
          name="EditLead" 
          component={EditLeadScreen} 
          options={{ title: 'Edit Lead', headerShown: true }}
        />
        <Stack.Screen 
          name="LeadDetail" 
          component={LeadDetailScreen} 
          options={{ title: 'Lead Details', headerShown: true }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
