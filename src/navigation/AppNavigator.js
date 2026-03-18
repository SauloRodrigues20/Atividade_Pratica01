import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Text, View } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import DrawerModalNavigator from './DrawerModalNavigator';
import DrawerScrollNavigator from './DrawerScrollNavigator';
import theme from '../styles/theme';

const Drawer = createDrawerNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.primary,
          },
          headerTintColor: theme.colors.textLight,
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: theme.fonts.large,
          },
          drawerStyle: {
            backgroundColor: theme.colors.drawerBackground,
            width: 260,
          },
          drawerActiveTintColor: theme.colors.primary,
          drawerInactiveTintColor: theme.colors.drawerItem,
          drawerLabelStyle: {
            fontSize: theme.fonts.regular,
            fontWeight: '600',
          },
          drawerActiveBackgroundColor: theme.colors.primary + '22',
        }}
      >
        <Drawer.Screen
          name="Início"
          component={HomeScreen}
          options={{
            drawerIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏠</Text>,
            headerTitle: () => (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 20, marginRight: 8 }}>📱</Text>
                <Text style={{ color: theme.colors.textLight, fontWeight: 'bold', fontSize: theme.fonts.large }}>
                  Atividade Prática 01
                </Text>
              </View>
            ),
          }}
        />
        <Drawer.Screen
          name="Modais"
          component={DrawerModalNavigator}
          options={{
            drawerIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🪟</Text>,
            headerShown: false,
          }}
        />
        <Drawer.Screen
          name="Listas"
          component={DrawerScrollNavigator}
          options={{
            drawerIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📋</Text>,
            headerShown: false,
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
