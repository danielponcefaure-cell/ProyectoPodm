export interface Evaluacion {
  id: string;
  fecha: string;
  componenteAfectado: string;
  descripcionFalla: string;
  reparado: boolean;
  tiempoReparacionHoras?: number;
}

export interface Equipo {
  id: string;
  nombre: string;
  marca: string;
  modelo: string;
  serie: string;
  fechaEntrada: string;
  fechaSalida?: string;
  estado: 'en_taller' | 'reparado' | 'entregado';
  evaluaciones: Evaluacion[];
  criticidad: number; // 0 a 100
}
