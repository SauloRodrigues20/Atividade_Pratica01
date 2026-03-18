import React, { useState } from 'react';
import { View, Text, Modal } from 'react-native';
import modalStyles from '../../styles/modalStyles';
import CustomButton from '../../components/CustomButton';
import theme from '../../styles/theme';

export default function ModalSlideScreen() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={modalStyles.container}>
      <Text style={modalStyles.icon}>⬆️</Text>
      <Text style={modalStyles.title}>Modal Slide</Text>
      <Text style={modalStyles.description}>
        Este modal utiliza a animação padrão{' '}
        <Text style={{ fontWeight: 'bold', color: theme.colors.modalSlide }}>slide</Text>, onde a janela desliza de baixo para cima ao ser exibida e desliza de volta ao fechar.
      </Text>

      <CustomButton
        title="Abrir Modal Slide"
        onPress={() => setVisible(true)}
        color={theme.colors.modalSlide}
      />

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={modalStyles.modalOverlay}>
          <View style={modalStyles.modalContainer}>
            <Text style={modalStyles.modalIcon}>⬆️</Text>

            <View style={[modalStyles.badgeContainer, { backgroundColor: theme.colors.modalSlide }]}>
              <Text style={modalStyles.badgeText}>ANIMAÇÃO: SLIDE</Text>
            </View>

            <Text style={modalStyles.modalTitle}>Modal Slide</Text>
            <Text style={modalStyles.modalText}>
              Este modal deslizou de baixo para cima! A propriedade{' '}
              <Text style={{ fontWeight: 'bold' }}>animationType="slide"</Text> controla esse comportamento.
            </Text>

            <CustomButton
              title="Fechar Modal"
              onPress={() => setVisible(false)}
              color={theme.colors.modalSlide}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
