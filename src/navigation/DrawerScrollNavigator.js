import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Text, View } from 'react-native';
import ScrollTabsNavigator from './ScrollTabsNavigator';
import theme from '../styles/theme';

const Drawer = createDrawerNavigator();

export default function DrawerScrollNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.sectionList,
        },
        headerTintColor: theme.colors.textLight,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: theme.fonts.large,
        },
        drawerStyle: {
          backgroundColor: theme.colors.drawerBackground,
          width: 240,
        },
        drawerActiveTintColor: theme.colors.sectionList,
        drawerInactiveTintColor: theme.colors.drawerItem,
        drawerLabelStyle: {
          fontSize: theme.fonts.regular,
          fontWeight: '600',
        },
      }}
    >
      <Drawer.Screen
        name="ListasArea"
        component={ScrollTabsNavigator}
        options={{
          title: 'Listas',
          drawerLabel: 'Listas',
          drawerIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📋</Text>,
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, marginRight: 8 }}>📋</Text>
              <Text style={{ color: theme.colors.textLight, fontWeight: 'bold', fontSize: theme.fonts.large }}>
                Listas com Rolagem
              </Text>
            </View>
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
