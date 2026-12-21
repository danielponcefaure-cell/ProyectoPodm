import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { cargarEquipos } from '../lib/storage';
import { calcularCriticidad } from '../lib/criticidad';
import { Equipo } from '../types';
import { PieChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

export default function ReportesScreen() {
  const [equipos, setEquipos] = useState<Equipo[]>([]);

  useEffect(() => {
    cargarEquipos().then(setEquipos);
  }, []);

  // Datos para el gráfico de criticidad
  const criticos = equipos.filter(e => calcularCriticidad(e) >= 70).length;
  const moderados = equipos.filter(e => { const c = calcularCriticidad(e); return c >= 40 && c < 70; }).length;
  const bajos = equipos.filter(e => calcularCriticidad(e) < 40).length;

  const pieData = [
    { name: 'Críticos', population: criticos, color: '#dc2626', legendFontColor: '#374151', legendFontSize: 12 },
    { name: 'Moderados', population: moderados, color: '#f59e0b', legendFontColor: '#374151', legendFontSize: 12 },
    { name: 'Bajos', population: bajos, color: '#10b981', legendFontColor: '#374151', legendFontSize: 12 },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Reporte de Criticidad</Text>
      
      <View style={styles.chartContainer}>
        <PieChart
          data={pieData}
          width={screenWidth - 40}
          height={220}
          chartConfig={{
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
        />
      </View>

      <Text style={styles.sectionTitle}>Equipos con mayor reincidencia</Text>
      {equipos.sort((a, b) => calcularCriticidad(b) - calcularCriticidad(a)).map(e => {
        const criticidad = calcularCriticidad(e);
        // Componente más fallado
        const conteo: Record<string, number> = {};
        e.evaluaciones.forEach(ev => { conteo[ev.componenteAfectado] = (conteo[ev.componenteAfectado] || 0) + 1; });
        const componenteTop = Object.entries(conteo).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Sin fallas';
        
        return (
          <View key={e.id} style={styles.item}>
            <Text style={styles.itemTitle}>{e.nombre} ({e.serie})</Text>
            <Text style={styles.itemDetail}>Criticidad: {criticidad}% | Componente recurrente: {componenteTop}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#f3f4f6' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1f2937', marginBottom: 20 },
  chartContainer: { alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#374151', marginBottom: 12 },
  item: { backgroundColor: '#fff', padding: 14, borderRadius: 8, marginBottom: 8 },
  itemTitle: { fontSize: 15, fontWeight: '600', color: '#1f2937' },
  itemDetail: { fontSize: 13, color: '#6b7280', marginTop: 4 }
});
