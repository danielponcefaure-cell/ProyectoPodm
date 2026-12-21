import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { agregarEquipo } from '../lib/storage';
import { v4 as uuidv4 } from 'uuid';

export default function NuevoEquipoScreen() {
  const [nombre, setNombre] = useState('');
  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [serie, setSerie] = useState('');
  const router = useRouter();

  const handleGuardar = async () => {
    if (!nombre || !marca || !serie) {
      Alert.alert('Error', 'Nombre, marca y serie son obligatorios');
      return;
    }
    const nuevoEquipo = {
      id: uuidv4(),
      nombre,
      marca,
      modelo,
      serie,
      fechaEntrada: new Date().toISOString(),
      estado: 'en_taller' as const,
      evaluaciones: [],
      criticidad: 0
    };
    await agregarEquipo(nuevoEquipo);
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nombre del equipo *</Text>
      <TextInput style={styles.input} value={nombre} onChangeText={setNombre} placeholder="Ej: Monitor de signos vitales" />
      
      <Text style={styles.label}>Marca *</Text>
      <TextInput style={styles.input} value={marca} onChangeText={setMarca} placeholder="Ej: Philips" />
      
      <Text style={styles.label}>Modelo</Text>
      <TextInput style={styles.input} value={modelo} onChangeText={setModelo} placeholder="Ej: IntelliVue MX450" />
      
      <Text style={styles.label}>Número de serie *</Text>
      <TextInput style={styles.input} value={serie} onChangeText={setSerie} placeholder="Ej: SN-123456" />

      <TouchableOpacity style={styles.button} onPress={handleGuardar}>
        <Text style={styles.buttonText}>Registrar Entrada</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#f3f4f6' },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 6, marginTop: 16 },
  input: { backgroundColor: '#fff', padding: 14, borderRadius: 8, borderWidth: 1, borderColor: '#d1d5db', fontSize: 16 },
  button: { backgroundColor: '#2563eb', padding: 16, borderRadius: 8, marginTop: 32, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
