import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Text, View } from 'react-native';
import ModalTabsNavigator from './ModalTabsNavigator';
import theme from '../styles/theme';

const Drawer = createDrawerNavigator();

export default function DrawerModalNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.modalSlide,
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
        drawerActiveTintColor: theme.colors.modalSlide,
        drawerInactiveTintColor: theme.colors.drawerItem,
        drawerLabelStyle: {
          fontSize: theme.fonts.regular,
          fontWeight: '600',
        },
      }}
    >
      <Drawer.Screen
        name="ModaisArea"
        component={ModalTabsNavigator}
        options={{
          title: 'Modais',
          drawerLabel: 'Modais',
          drawerIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🪟</Text>,
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 20, marginRight: 8 }}>🪟</Text>
              <Text style={{ color: theme.colors.textLight, fontWeight: 'bold', fontSize: theme.fonts.large }}>
                Modais
              </Text>
            </View>
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
