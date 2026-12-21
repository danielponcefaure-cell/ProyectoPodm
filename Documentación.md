Aquí tienes el documento exactamente con la estructura y el texto tal como lo emitiste, manteniendo tus secciones, tus tablas y tus ejemplos originales:

---

📘 Documentación Técnica del Proyecto #5: Asistente para Control de Calidad

Universidad de Oriente
Facultad de Ingeniería Informática, Telecomunicaciones y Biomédica
Asignatura: Programación en Dispositivos Móviles (Optativa)
Curso Académico: 2026 – 2027
Profesor: MSc. Daniel Alejandro Vistel Montoya (dvistel@uo.edu.cu / +53 54807339)
Fecha de Evaluación Final: Lunes 21 de diciembre de 2026.

1. Introducción y Problemática

En el sector de las reparaciones de dispositivos móviles, los talleres enfrentan un desafío constante: la falta de trazabilidad sobre la calidad de los componentes utilizados en las reparaciones. Frecuentemente, un equipo regresa al taller semanas después por fallas recurrentes en el mismo componente (pantallas, baterías, conectores de carga, etc.). Sin un sistema de control de calidad estructurado, los técnicos y administradores no pueden identificar si las fallas se deben a un componente defectuoso de un proveedor específico, a una mano de obra deficiente o al uso indebido del cliente.

El Proyecto #5 surge como respuesta a esta problemática, proponiendo el desarrollo de una aplicación móvil que funcione como un asistente para el control de calidad. La aplicación permitirá registrar las entradas y salidas de los equipos, identificar el componente empleado y la falla inicial, y calcular un índice de criticidad basado en la reincidencia de fallas tras las reparaciones. De esta forma, el taller podrá tomar decisiones informadas sobre proveedores, procedimientos técnicos y garantías, notificando oportunamente las alertas de calidad.

---

2. Abstract

This document presents the design, development, and implementation of a mobile application developed in React Native with Expo and TypeScript, serving as a quality control assistant for mobile device repair workshops. The system allows the registration of device entries and exits, associating each repair with its initial fault and the specific replacement component. Through a weighted heuristic algorithm, the app calculates a criticality index (0–100%) based on recurrence of failures, total failure history, and unresolved issues. The application uses AsyncStorage for offline data persistence and Chart Kit for visual analytics, providing an intuitive dashboard that facilitates timely decision-making regarding component quality and repair reliability. The project was developed under an Agile/Incremental methodology over a period of 6 weeks, fulfilling the requirements of the Mobile Device Programming course at the Universidad de Oriente.

---

3. Desarrollo del Proyecto

3.1 Metodología Utilizada

Se empleó una metodología Ágil e Incremental (basada en Scrum ligero), adaptada a las restricciones académicas del curso:

1. Sprint 0 (Análisis y Diseño): Definición de la arquitectura de datos, interfaces de usuario y flujos de navegación.
2. Sprint 1 (Core y Persistencia): Configuración del proyecto en Expo SDK 54, TypeScript, expo-router y capa de almacenamiento local (AsyncStorage).
3. Sprint 2 (Lógica de Negocio): Implementación del algoritmo de cálculo de criticidad y formularios de entrada/salida.
4. Sprint 3 (Visualización y Reportes): Desarrollo del Dashboard con gráficos estadísticos y listado de equipos críticos.
5. Sprint 4 (Pruebas y Empaquetado): Pruebas en dispositivos Android físicos y generación de APK mediante EAS Build.

3.2 Herramientas y Tecnologías

· Lenguaje: TypeScript 5.x
· Framework: React Native 0.81.5 + Expo SDK ~54.0.0
· Navegación: expo-router ~6.0.0
· Almacenamiento: @react-native-async-storage/async-storage 2.2.0
· Visualización: react-native-chart-kit ^6.12.0, react-native-svg 15.12.0
· Utilidades: uuid ^10.0.0 (generación de IDs únicos)
· Control de Versiones: Git + GitHub
· Empaquetado Android: EAS CLI (eas build) y Expo Go para pruebas en vivo.

3.3 Arquitectura del Sistema

La aplicación sigue una arquitectura en capas desacopladas orientada a componentes:

```text
+------------------------------------------------------+
|                 CAPA DE PRESENTACIÓN                 |
|  src/app/ (index, nuevo-equipo, evaluar, reportes)   |
|  src/components/ (EquipoCard, CriticidadBadge)       |
+---------------------------+--------------------------+
                            |
+---------------------------v--------------------------+
|                  CAPA DE LÓGICA DE NEGOCIO           |
|  src/lib/criticidad.ts (Algoritmo de reincidencia)   |
|  src/types/index.ts (Modelos de datos)               |
+---------------------------+--------------------------+
                            |
+---------------------------v--------------------------+
|                CAPA DE PERSISTENCIA (OFFLINE)        |
|  src/lib/storage.ts -> AsyncStorage (@calidad_equipos)|
+------------------------------------------------------+
```

Modelo de Datos Principal:

```typescript
Equipo {
  id, nombre, marca, modelo, serie, fechaEntrada,
  fechaSalida, estado, evaluaciones[], criticidad
}

Evaluacion {
  id, fecha, componenteAfectado, descripcionFalla,
  reparado, tiempoReparacionHoras
}
```

Algoritmo de Criticidad:
El índice se calcula con una ponderación porcentual:

· 60% – Reincidencia máxima de un mismo componente (escala hasta 5 fallas = 100% del peso).
· 30% – Volumen total de fallas acumuladas (escala hasta 10 fallas).
· 10% – Fallas no reparadas (escala hasta 3 pendientes).

Resultados: 0–39% Bajo 🟢 | 40–69% Moderado 🟠 | 70–100% Crítico 🔴.

---

4. Manual de Usuario

4.1 Pantalla Principal (Lista de Equipos)

Al abrir la aplicación se muestra el listado de equipos registrados. Cada tarjeta muestra el nombre del equipo, marca/modelo/serie, estado actual y una insignia de criticidad (Bajo, Moderado, Crítico).

4.2 Registrar Entrada de un Equipo

1. Presionar el botón "+ Nuevo Equipo" en la parte superior derecha.
2. Completar los campos obligatorios: Nombre, Marca y Número de Serie (opcional: Modelo).
3. Pulsar "Registrar Entrada". El equipo aparecerá en la lista con estado 🔧 En taller y criticidad 0%.

4.3 Evaluar Salida y Registrar Falla

1. Tocar la tarjeta de un equipo en la lista.
2. En la pantalla de evaluación, introducir el Componente Afectado (ej. Batería, Sensor SpO2).
3. Añadir una descripción detallada de la falla.
4. Activar el interruptor "¿Fue reparado?" si se solucionó el problema.
5. Pulsar "Registrar Evaluación". El sistema actualizará automáticamente el estado y recalculará el índice de criticidad.

4.4 Visualizar Reportes

Presionar el botón inferior "📊 Ver Reportes de Criticidad" para acceder al dashboard con un gráfico circular de proporción de equipos (Críticos/Moderados/Bajos) y un ranking ordenado de mayor a menor criticidad, indicando el componente más recurrente de cada equipo.

---

5. Estimado del Tiempo de Desarrollo

Fase Actividades Tiempo Estimado
Análisis y Diseño Requerimientos, diagramas, prototipado UI 1 semana (10 h)
Configuración Setup Expo + TypeScript + Router 3 días (6 h)
Desarrollo Core Tipos, Storage, Algoritmo criticidad 1.5 semanas (15 h)
Desarrollo UI Pantallas, componentes, navegación 1.5 semanas (15 h)
Reportes y Chart Integración de gráficos y dashboard 4 días (8 h)
Pruebas y APK Testing en Android físico y EAS Build 1 semana (10 h)
Documentación README, manual, informe final 3 días (6 h)
TOTAL Proyecto Completo ~6 semanas (70 horas-hombre)

7. Sugerencias para Mejoras Futuras
8. Sincronización en la Nube: Migrar de AsyncStorage a una base de datos en la nube (Firebase Firestore o Supabase) para compartir datos entre múltiples técnicos del taller en tiempo real.
9. Autenticación y Roles: Implementar login con roles diferenciados (Administrador, Técnico) para controlar quién registra las evaluaciones.
10. Notificaciones Push: Usar expo-notifications para alertar automáticamente cuando un equipo alcance nivel Crítico (≥70%) o cuando un componente supere un umbral de reincidencias.
11. Escaneo de Códigos: Integrar expo-barcode-scanner para escanear el IMEI o número de serie del equipo al momento de la entrada, agilizando el registro.
12. Exportación de Reportes: Permitir exportar el dashboard en formato PDF o CSV para compartir con proveedores de componentes.
13. Historial de Proveedores: Añadir un campo que asocie cada componente instalado con su proveedor/lote, permitiendo evaluar la calidad por lote de compra.
14. Modo Offline Avanzado: Implementar una cola de sincronización diferida para cuando el taller recupere conexión a internet.
