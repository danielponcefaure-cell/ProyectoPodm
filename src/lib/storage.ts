import AsyncStorage from '@react-native-async-storage/async-storage';
import { Equipo } from '../types';

const STORAGE_KEY = '@calidad_equipos';

export const guardarEquipos = async (equipos: Equipo[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(equipos));
  } catch (e) {
    console.error('Error guardando equipos:', e);
  }
};

export const cargarEquipos = async (): Promise<Equipo[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error cargando equipos:', e);
    return [];
  }
};

export const agregarEquipo = async (equipo: Equipo): Promise<Equipo[]> => {
  const equipos = await cargarEquipos();
  const nuevos = [...equipos, equipo];
  await guardarEquipos(nuevos);
  return nuevos;
};

export const actualizarEquipo = async (equipoActualizado: Equipo): Promise<Equipo[]> => {
  const equipos = await cargarEquipos();
  const nuevos = equipos.map(e => e.id === equipoActualizado.id ? equipoActualizado : e);
  await guardarEquipos(nuevos);
  return nuevos;
};
