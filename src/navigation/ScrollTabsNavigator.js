import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import ScrollViewScreen from '../screens/scroll/ScrollViewScreen';
import FlatListScreen from '../screens/scroll/FlatListScreen';
import SectionListScreen from '../screens/scroll/SectionListScreen';
import theme from '../styles/theme';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  ScrollView: '📜',
  FlatList: '📋',
  SectionList: '🗂️',
};

const TAB_COLORS = {
  ScrollView: theme.colors.scrollView,
  FlatList: theme.colors.flatList,
  SectionList: theme.colors.sectionList,
};

export default function ScrollTabsNavigator() {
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
      <Tab.Screen name="ScrollView" component={ScrollViewScreen} />
      <Tab.Screen name="FlatList" component={FlatListScreen} />
      <Tab.Screen name="SectionList" component={SectionListScreen} />
    </Tab.Navigator>
  );
}
