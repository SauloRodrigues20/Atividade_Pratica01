import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import scrollStyles from '../../styles/scrollStyles';
import { scrollViewData } from '../../utils/data';
import theme from '../../styles/theme';

export default function ScrollViewScreen() {
  return (
    <View style={scrollStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={scrollStyles.header}>
          <Text style={scrollStyles.headerIcon}>📜</Text>
          <Text style={scrollStyles.headerTitle}>ScrollView</Text>
          <Text style={scrollStyles.headerSubtitle}>
            Conteúdo rolável com renderização completa
          </Text>
        </View>

        {scrollViewData.map((item) => (
          <View key={item.id} style={scrollStyles.scrollCard}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
              <View
                style={[scrollStyles.scrollCardAccent, { backgroundColor: item.color }]}
              />
              <View style={{ flex: 1 }}>
                <Text style={scrollStyles.scrollCardTitle}>{item.title}</Text>
                <Text style={scrollStyles.scrollCardText}>{item.text}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: theme.spacing.xxl }} />
      </ScrollView>
    </View>
  );
}
