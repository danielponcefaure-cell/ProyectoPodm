import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, Switch } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { cargarEquipos, actualizarEquipo } from '../lib/storage';
import { Equipo } from '../types';
import { v4 as uuidv4 } from 'uuid';

export default function EvaluarEquipoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [equipo, setEquipo] = useState<Equipo | null>(null);
  const [componente, setComponente] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [reparado, setReparado] = useState(false);
  const router = useRouter();

  useEffect(() => {
    cargarEquipos().then(equipos => {
      const found = equipos.find(e => e.id === id);
      if (found) setEquipo(found);
    });
  }, [id]);

  const handleGuardar = async () => {
    if (!equipo || !componente.trim()) {
      Alert.alert('Error', 'Debe indicar el componente afectado');
      return;
    }

    const nuevaEvaluacion = {
      id: uuidv4(),
      fecha: new Date().toISOString(),
      componenteAfectado: componente.trim(),
      descripcionFalla: descripcion.trim(),
      reparado
    };

    const equipoActualizado: Equipo = {
      ...equipo,
      evaluaciones: [...equipo.evaluaciones, nuevaEvaluacion],
      fechaSalida: reparado ? new Date().toISOString() : equipo.fechaSalida,
      estado: reparado ? 'reparado' : equipo.estado
    };

    await actualizarEquipo(equipoActualizado);
    router.back();
  };

  if (!equipo) return <View style={styles.container}><Text>Cargando...</Text></View>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Evaluar salida</Text>
      <Text style={styles.subtitle}>{equipo.nombre} - {equipo.serie}</Text>
      
      <Text style={styles.label}>Componente afectado *</Text>
      <TextInput style={styles.input} value={componente} onChangeText={setComponente} placeholder="Ej: Batería, sensor SpO2, fuente de poder" />
      
      <Text style={styles.label}>Descripción de la falla</Text>
      <TextInput style={[styles.input, styles.textArea]} value={descripcion} onChangeText={setDescripcion} placeholder="Detalle del problema encontrado..." multiline numberOfLines={4} />
      
      <View style={styles.switchRow}>
        <Text style={styles.label}>¿Fue reparado?</Text>
        <Switch value={reparado} onValueChange={setReparado} />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleGuardar}>
        <Text style={styles.buttonText}>Registrar Evaluación</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#f3f4f6' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1f2937' },
  subtitle: { fontSize: 16, color: '#6b7280', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 6, marginTop: 16 },
  input: { backgroundColor: '#fff', padding: 14, borderRadius: 8, borderWidth: 1, borderColor: '#d1d5db', fontSize: 16 },
  textArea: { height: 100, textAlignVertical: 'top' },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, paddingHorizontal: 4 },
  button: { backgroundColor: '#10b981', padding: 16, borderRadius: 8, marginTop: 32, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
