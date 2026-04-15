import React from 'react';
import { View, Text } from 'react-native';
import homeStyles from '../styles/homeStyles';
import globalStyles from '../styles/globalStyles';

export default function HomeScreen() {
  return (
    <View style={homeStyles.container}>
      <View style={homeStyles.logoContainer}>
        <Text style={homeStyles.logoText}>📱</Text>
      </View>

      <Text style={homeStyles.welcomeTitle}>Bem-vindo!</Text>

      <Text style={homeStyles.welcomeSubtitle}>
        Bem-vindo ao aplicativo. Utilize o menu de navegação para acessar as telas de modais e as listas com rolagem.
      </Text>

      <View style={homeStyles.infoCard}>
        <View style={homeStyles.infoRow}>
          <Text style={homeStyles.infoIcon}>☰</Text>
          <View style={{ flex: 1 }}>
            <Text style={homeStyles.infoTitle}>Modais</Text>
            <Text style={homeStyles.infoText}>
              Acesse o menu gaveta e escolha "Modais" para explorar os diferentes tipos de animação de modal.
            </Text>
          </View>
        </View>

        <View style={[globalStyles.divider]} />

        <View style={homeStyles.infoRow}>
          <Text style={homeStyles.infoIcon}>📋</Text>
          <View style={{ flex: 1 }}>
            <Text style={homeStyles.infoTitle}>Listas com Rolagem</Text>
            <Text style={homeStyles.infoText}>
              Acesse o menu gaveta e escolha "Listas" para explorar ScrollView, FlatList e SectionList.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
