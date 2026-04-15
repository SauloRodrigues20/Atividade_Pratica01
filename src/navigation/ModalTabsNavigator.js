import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import ModalSlideScreen from '../screens/modals/ModalSlideScreen';
import ModalFadeScreen from '../screens/modals/ModalFadeScreen';
import ModalNoneScreen from '../screens/modals/ModalNoneScreen';
import theme from '../styles/theme';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  'Modal Slide': '⬆️',
  'Modal Fade': '🌫️',
  'Modal None': '⬜',
};

const TAB_COLORS = {
  'Modal Slide': theme.colors.modalSlide,
  'Modal Fade': theme.colors.modalFade,
  'Modal None': theme.colors.modalNone,
};

export default function ModalTabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: focused ? 22 : 18 }}>{TAB_ICONS[route.name]}</Text>
        ),
        tabBarActiveTintColor: TAB_COLORS[route.name] || theme.colors.tabBarActive,
        tabBarInactiveTintColor: theme.colors.tabBarInactive,
        tabBarStyle: {
          backgroundColor: theme.colors.tabBar,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: theme.fonts.small,
          fontWeight: '600',
        },
      })}
    >
      <Tab.Screen name="Modal Slide" component={ModalSlideScreen} />
      <Tab.Screen name="Modal Fade" component={ModalFadeScreen} />
      <Tab.Screen name="Modal None" component={ModalNoneScreen} />
    </Tab.Navigator>
  );
}
