import React, { useState } from 'react';
import { View, Text, Modal } from 'react-native';
import modalStyles from '../../styles/modalStyles';
import CustomButton from '../../components/CustomButton';
import theme from '../../styles/theme';

export default function ModalNoneScreen() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={modalStyles.container}>
      <Text style={modalStyles.icon}>⬜</Text>
      <Text style={modalStyles.title}>Modal None</Text>
      <Text style={modalStyles.description}>
        Este modal utiliza{' '}
        <Text style={{ fontWeight: 'bold', color: theme.colors.modalNone }}>sem animação</Text>. A janela aparece e desaparece instantaneamente, sem qualquer transição visual.
      </Text>

      <CustomButton
        title="Abrir Modal None"
        onPress={() => setVisible(true)}
        color={theme.colors.modalNone}
      />

      <Modal
        visible={visible}
        transparent
        animationType="none"
        onRequestClose={() => setVisible(false)}
      >
        <View style={modalStyles.modalOverlay}>
          <View style={modalStyles.modalContainer}>
            <Text style={modalStyles.modalIcon}>⬜</Text>

            <View style={[modalStyles.badgeContainer, { backgroundColor: theme.colors.modalNone }]}>
              <Text style={modalStyles.badgeText}>ANIMAÇÃO: NONE</Text>
            </View>

            <Text style={modalStyles.modalTitle}>Modal None</Text>
            <Text style={modalStyles.modalText}>
              Este modal apareceu sem animação! A propriedade{' '}
              <Text style={{ fontWeight: 'bold' }}>animationType="none"</Text> desativa qualquer transição.
            </Text>

            <CustomButton
              title="Fechar Modal"
              onPress={() => setVisible(false)}
              color={theme.colors.modalNone}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
