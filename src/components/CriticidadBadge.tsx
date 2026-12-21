import { View, Text, StyleSheet } from 'react-native';
import { getCriticidadColor, getCriticidadLabel } from '../lib/criticidad';

export const CriticidadBadge = ({ criticidad }: { criticidad: number }) => {
  const color = getCriticidadColor(criticidad);
  const label = getCriticidadLabel(criticidad);
  
  return (
    <View style={[styles.badge, { backgroundColor: color + '20' }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  text: { fontSize: 12, fontWeight: '600' }
});
