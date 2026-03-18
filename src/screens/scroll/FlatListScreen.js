import React from 'react';
import { View, Text, FlatList } from 'react-native';
import scrollStyles from '../../styles/scrollStyles';
import { flatListData } from '../../utils/data';

function FlatListItem({ item }) {
  return (
    <View style={scrollStyles.itemCard}>
      <View style={[scrollStyles.itemAvatar, { backgroundColor: item.color + '22' }]}>
        <Text style={scrollStyles.itemAvatarText}>{item.icon}</Text>
      </View>
      <View style={scrollStyles.itemContent}>
        <Text style={scrollStyles.itemTitle}>{item.title}</Text>
        <Text style={scrollStyles.itemSubtitle}>{item.subtitle}</Text>
      </View>
      <View style={[scrollStyles.itemBadge, { backgroundColor: item.color }]}>
        <Text style={scrollStyles.itemBadgeText}>#{item.id}</Text>
      </View>
    </View>
  );
}

export default function FlatListScreen() {
  return (
    <View style={scrollStyles.container}>
      <FlatList
        data={flatListData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FlatListItem item={item} />}
        ListHeaderComponent={
          <View style={scrollStyles.header}>
            <Text style={scrollStyles.headerIcon}>📋</Text>
            <Text style={scrollStyles.headerTitle}>FlatList</Text>
            <Text style={scrollStyles.headerSubtitle}>
              Lista otimizada com renderização virtual
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 48 }}
      />
    </View>
  );
}
