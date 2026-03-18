import React, { useState } from 'react';
import { View, Text, Modal } from 'react-native';
import modalStyles from '../../styles/modalStyles';
import CustomButton from '../../components/CustomButton';
import theme from '../../styles/theme';

export default function ModalFadeScreen() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={modalStyles.container}>
      <Text style={modalStyles.icon}>🌫️</Text>
      <Text style={modalStyles.title}>Modal Fade</Text>
      <Text style={modalStyles.description}>
        Este modal utiliza a animação{' '}
        <Text style={{ fontWeight: 'bold', color: theme.colors.modalFade }}>fade</Text>, onde a janela aparece gradualmente e desaparece com uma transição suave de opacidade.
      </Text>

      <CustomButton
        title="Abrir Modal Fade"
        onPress={() => setVisible(true)}
        color={theme.colors.modalFade}
      />

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View style={modalStyles.modalOverlay}>
          <View style={modalStyles.modalContainer}>
            <Text style={modalStyles.modalIcon}>🌫️</Text>

            <View style={[modalStyles.badgeContainer, { backgroundColor: theme.colors.modalFade }]}>
              <Text style={modalStyles.badgeText}>ANIMAÇÃO: FADE</Text>
            </View>

            <Text style={modalStyles.modalTitle}>Modal Fade</Text>
            <Text style={modalStyles.modalText}>
              Este modal apareceu com um efeito de fade! A propriedade{' '}
              <Text style={{ fontWeight: 'bold' }}>animationType="fade"</Text> controla esse comportamento.
            </Text>

            <CustomButton
              title="Fechar Modal"
              onPress={() => setVisible(false)}
              color={theme.colors.modalFade}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
