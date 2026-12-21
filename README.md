
# 📱 Proyecto #5 – Asistente para Control de Calidad

**Asignatura:** Programación en Dispositivos Móviles (Optativa)  
**Carrera:** Ingeniería Informática – 3er Año  
**Evaluación Final:** Lunes 21 de diciembre de 2026  
**Profesor:** MSc. Daniel Alejandro Vistel Montoya (`dvistel@uo.edu.cu` / +53 54807339)

---

## 👥 Equipo de Trabajo

**Equipo 5 – Proyecto 5**

| Nombre y Apellidos | Rol en el Proyecto |
| :--- | :--- |
| **Cristian Daniel Ponce Faure ** | Líder de Proyecto / Desarrollo Frontend |
| **Jorge Manuel Cutiño Vidal** | Desarrollo de Lógica de Negocio (Algoritmo de Criticidad) |
| **Reyler William González Ramos** | Diseño de Interfaz de Usuario (UI/UX) y Navegación |
| **Lisne De La Caridad Puente H** | Persistencia de Datos y Pruebas de Integración |
| **Daylis Cecilia Rodríguez N** | Documentación Técnica, Pruebas en Android y Empaquetado |

---

## 🎯 Objetivo del Proyecto

### Objetivo General
Desarrollar una aplicación móvil que funcione como un **asistente para el control de calidad** en talleres de reparación de dispositivos móviles, permitiendo evaluar la calidad de los componentes utilizados y calcular un índice de criticidad basado en la reincidencia de fallas tras las reparaciones, para apoyar la toma de decisiones.

### Objetivos Específicos
1. **Control de Entradas y Salidas:** Registrar de forma estructurada el ingreso de equipos al taller con su identificación de falla inicial (marca, modelo, número de serie) y su respectiva salida.
2. **Identificación de Componentes:** Asociar cada reparación a un componente específico (ej. pantalla, batería, placa base, puerto de carga) para rastrear su comportamiento.
3. **Cálculo de Criticidad:** Implementar un algoritmo que evalúe el regreso al taller por reincidencias de fallas, otorgando una puntuación del 0 al 100%.
4. **Notificación Oportuna:** Generar alertas visuales y reportes ejecutivos (gráficos) que permitan al técnico o jefe de taller identificar componentes o equipos problemáticos a tiempo.

---

## ⚙️ Herramientas y Tecnologías Utilizadas

Este proyecto fue desarrollado siguiendo un enfoque multiplataforma moderno, listo para compilar en Android:

* **Lenguaje Principal:** TypeScript (tipado estático sobre JavaScript)
* **Framework Móvil:** React Native `0.81.5` con **Expo SDK 54**
* **Enrutamiento:** `expo-router` (navegación basada en archivos)
* **Almacenamiento Local:** `@react-native-async-storage/async-storage` (persistencia offline)
* **Visualización de Datos:** `react-native-chart-kit` y `react-native-svg` (gráficos de criticidad)
* **Gestión de Identificadores:** `uuid`
* **Entorno de Desarrollo:** Node.js, npm, Git, GitHub, Expo Go / EAS CLI

---

## 📂 Estructura del Repositorio

```text
Norte/
├── assets/                     # Recursos gráficos (iconos, splash)
├── docs/                       # Documentación adicional
├── src/
│   ├── app/                    # Pantallas y rutas (expo-router)
│   │   ├── _layout.tsx         # Configuración de navegación
│   │   ├── index.tsx           # Lista de equipos y estado
│   │   ├── nuevo-equipo.tsx    # Registro de entrada
│   │   ├── evaluar-equipo.tsx  # Registro de salida/evaluación
│   │   └── reportes.tsx        # Dashboard de criticidad
│   ├── components/
│   │   ├── EquipoCard.tsx
│   │   └── CriticidadBadge.tsx
│   ├── lib/
│   │   ├── storage.ts          # Persistencia AsyncStorage
│   │   └── criticidad.ts       # Algoritmo de cálculo de reincidencia
│   └── types/
│       └── index.ts            # Interfaces TypeScript
├── app.json
├── eas.json
├── package.json
└── tsconfig.json
```

---

🚀 Cómo ejecutar la aplicación

Existen dos formas principales de correr el proyecto en un dispositivo Android o en un entorno de desarrollo.

Prerrequisitos

· Node.js (versión 20 LTS o superior)
· npm o yarn
· Git
· Un dispositivo Android físico (con Expo Go instalado desde Play Store) o un emulador Android (Android Studio).

1. Clonar el repositorio e instalar dependencias

```bash
git clone https://github.com/marcos050506/Norte.git
cd Norte
npm install
```

2. Método A: Ejecución con Expo Go (Desarrollo rápido en Android)

1. Inicia el servidor de desarrollo:
   ```bash
   npx expo start
   ```
2. Se mostrará un código QR en la terminal o en el navegador.
3. En tu teléfono Android:
   · Abre la aplicación Expo Go.
   · Escanea el código QR.
   · La aplicación se descargará en tu dispositivo y podrás probarla en tiempo real.
4. En un emulador Android:
   · Presiona la tecla a en la terminal con el emulador abierto (Android Studio) para lanzar la app automáticamente.

3. Método B: Compilación de APK para Android con EAS Build

El repositorio incluye el archivo eas.json configurado para generar un archivo instalable .apk:

1. Instala la CLI de EAS (si no la tienes):
   ```bash
   npm install -g eas-cli
   ```
2. Inicia sesión en tu cuenta de Expo:
   ```bash
   eas login
   ```
3. Genera el APK de producción o desarrollo:
   ```bash
   eas build -p android --profile preview
   ```
   (Asegúrate de tener configurado un perfil preview en eas.json con "android": { "buildType": "apk" }).
4. Una vez finalizado el proceso en la nube, descarga el enlace del .apk e instálalo en tu Android (habilitando "Instalar desde fuentes desconocidas").

4. Método C: Compilación local con Android Studio (Gradle)

Si deseas compilar sin servicios en la nube:

1. Genera los proyectos nativos:
   ```bash
   npx expo prebuild
   ```
2. Abre la carpeta android/ en Android Studio o ejecuta:
   ```bash
   cd android
   ./gradlew assembleDebug
   ```
3. El APK resultante estará en:
   ```text
   android/app/build/outputs/apk/debug/app-debug.apk
   ```

---

📊 Funcionamiento del Algoritmo de Criticidad

El índice se calcula dinámicamente en la clase src/lib/criticidad.ts:

· Peso por reincidencia del componente (60%): Mide cuántas veces falla el mismo componente en el mismo equipo.
· Peso por total de fallas (30%): Mide la acumulación histórica de fallas del equipo.
· Peso por fallas no reparadas (10%): Penaliza las evaluaciones pendientes de solución.

Escala de Resultados:

· 🟢 Bajo (0 – 39%): Equipo estable, componentes confiables.
· 🟠 Moderado (40 – 69%): Requiere seguimiento preventivo.
· 🔴 Crítico (70 – 100%): Reincidencia alta, se recomienda revisar la calidad del componente o reemplazar al proveedor.

---

📝 Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta el archivo LICENSE para más detalles.

---

Desarrollado para la asignatura de Programación en Dispositivos Móviles – Universidad de Oriente (UO) – 2026.

