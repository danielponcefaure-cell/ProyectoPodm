import { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { cargarEquipos } from '../lib/storage';
import { Equipo } from '../types';
import { getCriticidadColor, getCriticidadLabel, calcularCriticidad } from '../lib/criticidad';
import { CriticidadBadge } from '../components/CriticidadBadge';

export default function HomeScreen() {
  const [equipos, setEquipos] = useState<Equipo[]>([]);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      cargarEquipos().then(setEquipos);
    }, [])
  );

  const renderItem = ({ item }: { item: Equipo }) => {
    const criticidad = calcularCriticidad(item);
    return (
      <TouchableOpacity 
        style={styles.card}
        onPress={() => router.push({ pathname: '/evaluar-equipo', params: { id: item.id } })}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.nombre}</Text>
          <CriticidadBadge criticidad={criticidad} />
        </View>
        <Text style={styles.cardSubtitle}>{item.marca} {item.modelo} - S/N: {item.serie}</Text>
        <Text style={styles.cardStatus}>
          Estado: {item.estado === 'en_taller' ? '🔧 En taller' : item.estado === 'reparado' ? '✅ Reparado' : '📦 Entregado'}
        </Text>
        <Text style={styles.cardInfo}>Fallas registradas: {item.evaluaciones.length}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Asistente de Calidad</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => router.push('/nuevo-equipo')}
        >
          <Text style={styles.addButtonText}>+ Nuevo Equipo</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={equipos}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No hay equipos registrados. Presiona "+ Nuevo Equipo" para comenzar.</Text>
        }
      />

      <TouchableOpacity 
        style={styles.reportButton}
        onPress={() => router.push('/reportes')}
      >
        <Text style={styles.reportButtonText}>📊 Ver Reportes de Criticidad</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 60, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1f2937' },
  addButton: { backgroundColor: '#2563eb', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  addButtonText: { color: '#fff', fontWeight: '600' },
  list: { padding: 16 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#1f2937' },
  cardSubtitle: { fontSize: 14, color: '#6b7280', marginBottom: 4 },
  cardStatus: { fontSize: 13, color: '#4b5563', marginBottom: 4 },
  cardInfo: { fontSize: 13, color: '#9ca3af' },
  emptyText: { textAlign: 'center', color: '#9ca3af', marginTop: 40 },
  reportButton: { backgroundColor: '#1f2937', padding: 16, alignItems: 'center', margin: 16, borderRadius: 12 },
  reportButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 }
});
