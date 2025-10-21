# Gestor de Tareas 🚀

Una aplicación de gestión de tareas construida con React que combina los conceptos de estado, props, listas y renderizado condicional.

## ✨ Características

- **Sistema de Login**: Campo para ingresar nombre de usuario
- **Gestión de Tareas**: Agregar, marcar como completadas y eliminar tareas
- **Persistencia**: Las tareas se guardan en localStorage del navegador
- **Renderizado Condicional**: Diferentes mensajes según el estado de autenticación
- **Listas Dinámicas**: Renderizado dinámico de tareas con keys únicas

## 🏗️ Estructura del Proyecto

```
src/
├── App.js           # Componente principal
├── Login.js         # Componente de autenticación
├── ListaTareas.js   # Gestión de tareas con localStorage
├── Tarea.js         # Componente individual de tarea
└── index.js         # Punto de entrada de la aplicación
```

## 🚀 Instalación y Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar la aplicación:**
   ```bash
   npm start
   ```

3. **Abrir en el navegador:**
   La aplicación se abrirá automáticamente en `http://localhost:3000`

## 📋 Funcionalidades Implementadas

### Login.js
- ✅ Campo de texto para nombre de usuario
- ✅ Mensajes condicionales según estado de autenticación
- ✅ Validación de entrada no vacía

### ListaTareas.js
- ✅ Formulario para agregar tareas
- ✅ Lista dinámica de tareas
- ✅ Funciones para completar y eliminar tareas
- ✅ Persistencia con localStorage
- ✅ Mensaje cuando no hay tareas pendientes

### Tarea.js
- ✅ Componente reutilizable con props
- ✅ Estilos condicionales (tachado para tareas completadas)
- ✅ Botones de acción (completar/eliminar)

### App.js
- ✅ Integración de todos los componentes
- ✅ Control de estado global
- ✅ Interfaz de usuario cohesiva

## 🎯 Conceptos React Aplicados

- **useState**: Gestión de estado local
- **useEffect**: Efectos secundarios (localStorage)
- **Props**: Comunicación entre componentes
- **Renderizado Condicional**: Mostrar contenido según estado
- **Keys en Listas**: Identificadores únicos para elementos dinámicos
- **Event Handlers**: Manejo de eventos de usuario

## 💾 Persistencia de Datos

Las tareas se guardan automáticamente en el localStorage del navegador, por lo que:
- Las tareas persisten entre sesiones
- No se pierden al recargar la página
- Cada usuario puede tener su propia lista de tareas

## 🎨 Estilos

La aplicación incluye estilos básicos para una mejor experiencia de usuario:
- Diseño responsive
- Colores atractivos
- Botones interactivos
- Tipografía clara

---

**Desarrollado como ejercicio de práctica de React** 📚
