import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import theme from '../styles/theme';

export default function Header({ title, subtitle, color }) {
  const insets = useSafeAreaInsets();
  const bgColor = color || theme.colors.primary;

  return (
    <View style={[styles.container, { backgroundColor: bgColor, paddingTop: insets.top + theme.spacing.sm }]}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  title: {
    fontSize: theme.fonts.large,
    fontWeight: 'bold',
    color: theme.colors.textLight,
  },
  subtitle: {
    fontSize: theme.fonts.body,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
});
