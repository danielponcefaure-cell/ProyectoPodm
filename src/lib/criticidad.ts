import { Equipo } from '../types';

export const calcularCriticidad = (equipo: Equipo): number => {
  const totalEvaluaciones = equipo.evaluaciones.length;
  
  if (totalEvaluaciones === 0) return 0;

  // Contar reincidencias por componente
  const conteoComponentes: Record<string, number> = {};
  equipo.evaluaciones.forEach(e => {
    const comp = e.componenteAfectado.toLowerCase().trim();
    conteoComponentes[comp] = (conteoComponentes[comp] || 0) + 1;
  });

  // Encontrar el componente con más fallas
  const maxReincidencia = Math.max(...Object.values(conteoComponentes));
  
  // Factores de peso
  const pesoReincidencia = 60; // 60% del índice
  const pesoTotalFallas = 30; // 30% del índice
  const pesoNoReparado = 10; // 10% del índice

  // Cálculo
  const factorReincidencia = Math.min(maxReincidencia / 5, 1) * pesoReincidencia;
  const factorTotal = Math.min(totalEvaluaciones / 10, 1) * pesoTotalFallas;
  
  const fallasNoReparadas = equipo.evaluaciones.filter(e => !e.reparado).length;
  const factorNoReparado = Math.min(fallasNoReparadas / 3, 1) * pesoNoReparado;

  return Math.round(factorReincidencia + factorTotal + factorNoReparado);
};

export const getCriticidadColor = (criticidad: number): string => {
  if (criticidad >= 70) return '#dc2626'; // Rojo - Crítico
  if (criticidad >= 40) return '#f59e0b'; // Naranja - Medio
  return '#10b981'; // Verde - Bajo
};

export const getCriticidadLabel = (criticidad: number): string => {
  if (criticidad >= 70) return 'Crítico';
  if (criticidad >= 40) return 'Moderado';
  return 'Bajo';
};
