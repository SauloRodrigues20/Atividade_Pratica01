import React from 'react';
import { View, Text, SectionList } from 'react-native';
import scrollStyles from '../../styles/scrollStyles';
import { sectionListData } from '../../utils/data';
import theme from '../../styles/theme';

const SECTION_COLORS = [theme.colors.sectionList, theme.colors.primary, theme.colors.secondary];

function SectionItem({ item }) {
  return (
    <View style={scrollStyles.itemCard}>
      <View style={[scrollStyles.itemAvatar, { backgroundColor: theme.colors.sectionList + '22' }]}>
        <Text style={scrollStyles.itemAvatarText}>{item.icon}</Text>
      </View>
      <View style={scrollStyles.itemContent}>
        <Text style={scrollStyles.itemTitle}>{item.title}</Text>
        <Text style={scrollStyles.itemSubtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );
}

export default function SectionListScreen() {
  return (
    <View style={scrollStyles.container}>
      <SectionList
        sections={sectionListData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SectionItem item={item} />}
        renderSectionHeader={({ section, index }) => (
          <View
            style={[
              scrollStyles.sectionHeader,
              { borderLeftWidth: 3, borderLeftColor: SECTION_COLORS[index % SECTION_COLORS.length] },
            ]}
          >
            <Text
              style={[
                scrollStyles.sectionHeaderText,
                { color: SECTION_COLORS[index % SECTION_COLORS.length] },
              ]}
            >
              {section.title}
            </Text>
          </View>
        )}
        ListHeaderComponent={
          <View style={scrollStyles.header}>
            <Text style={scrollStyles.headerIcon}>🗂️</Text>
            <Text style={scrollStyles.headerTitle}>SectionList</Text>
            <Text style={scrollStyles.headerSubtitle}>
              Lista organizada em seções com cabeçalhos
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 48 }}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}
