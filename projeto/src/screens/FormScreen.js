import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

export default function FormScreen({ navigation }) {
  const [carName, setCarName] = useState('');
  const [clientName, setClientName] = useState('');
  const [rentalValue, setRentalValue] = useState('');
  const [rentalDate, setRentalDate] = useState('');
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setCarName('');
    setClientName('');
    setRentalValue('');
    setRentalDate('');
  };

  const handleSubmit = async () => {
    const numericValue = Number(rentalValue.replace(',', '.'));

    if (!carName.trim() || !clientName.trim() || !rentalValue.trim() || !rentalDate.trim()) {
      Alert.alert('Campos obrigatorios', 'Preencha todos os campos do aluguel.');
      return;
    }

    if (!Number.isFinite(numericValue) || numericValue <= 0) {
      Alert.alert('Valor invalido', 'Informe um valor numerico maior que zero.');
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, 'alugueis'), {
        carName: carName.trim(),
        clientName: clientName.trim(),
        rentalValue: numericValue,
        rentalDate: rentalDate.trim(),
        createdAt: serverTimestamp(),
        userId: auth.currentUser?.uid || null,
      });

      Alert.alert('Sucesso', 'Aluguel registrado com sucesso.');
      resetForm();
      navigation.navigate('Lista de Alugueis');
    } catch (error) {
      Alert.alert('Erro ao salvar', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>Novo aluguel</Text>

          <TextInput
            style={styles.input}
            placeholder="Nome do carro"
            value={carName}
            onChangeText={setCarName}
          />

          <TextInput
            style={styles.input}
            placeholder="Nome do cliente"
            value={clientName}
            onChangeText={setClientName}
          />

          <TextInput
            style={styles.input}
            placeholder="Valor do aluguel (ex: 150.00)"
            value={rentalValue}
            onChangeText={setRentalValue}
            keyboardType="decimal-pad"
          />

          <TextInput
            style={styles.input}
            placeholder="Data do aluguel (dd/mm/aaaa)"
            value={rentalDate}
            onChangeText={setRentalDate}
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Salvando...' : 'Registrar aluguel'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
    color: '#0f172a',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: '#ffffff',
  },
  button: {
    marginTop: 6,
    backgroundColor: '#0f766e',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});