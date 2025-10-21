import { useState, useEffect } from 'react';
import Tarea from './Tarea';

function ListaTareas({ nombreUsuario }) {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState('');
  const [mostrarGuardado, setMostrarGuardado] = useState(false);

  // Clave única para cada usuario en localStorage
  const claveUsuario = `tareas_${nombreUsuario.toLowerCase().replace(/\s+/g, '_')}`;

  // Cargar tareas desde localStorage al montar el componente
  useEffect(() => {
    const tareasGuardadas = localStorage.getItem(claveUsuario);
    if (tareasGuardadas) {
      try {
        const tareasParseadas = JSON.parse(tareasGuardadas);
        setTareas(tareasParseadas);
        console.log(`📂 Cargadas ${tareasParseadas.length} tareas para ${nombreUsuario}`);
      } catch (error) {
        console.error('Error al cargar tareas:', error);
        setTareas([]);
      }
    } else {
      console.log(`🆕 Lista nueva para ${nombreUsuario}`);
      setTareas([]);
    }
  }, [claveUsuario, nombreUsuario]);

  // Guardar tareas en localStorage automáticamente cada vez que cambien
  useEffect(() => {
    // Solo guardar si hay tareas y no es la carga inicial
    if (tareas.length > 0) {
      try {
        localStorage.setItem(claveUsuario, JSON.stringify(tareas));
        console.log(`✅ Tareas guardadas automáticamente para ${nombreUsuario}:`, tareas.length, 'tareas');
        // Mostrar indicador de guardado
        setMostrarGuardado(true);
        setTimeout(() => setMostrarGuardado(false), 2000);
      } catch (error) {
        console.error('Error al guardar tareas:', error);
      }
    }
  }, [tareas, claveUsuario, nombreUsuario]);

  // Función para guardar manualmente (backup)
  const guardarTareas = () => {
    try {
      localStorage.setItem(claveUsuario, JSON.stringify(tareas));
      console.log(`💾 Tareas guardadas manualmente para ${nombreUsuario}:`, tareas.length, 'tareas');
      setMostrarGuardado(true);
      setTimeout(() => setMostrarGuardado(false), 2000);
    } catch (error) {
      console.error('Error al guardar tareas:', error);
    }
  };

  const agregarTarea = () => {
    if (nuevaTarea.trim() !== '') {
      const nuevaTareaObj = {
        id: Date.now(),
        texto: nuevaTarea,
        completada: false,
        fechaCreacion: new Date().toISOString()
      };
      const nuevasTareas = [...tareas, nuevaTareaObj];
      setTareas(nuevasTareas);
      setNuevaTarea('');
      
      // Guardado inmediato
      try {
        localStorage.setItem(claveUsuario, JSON.stringify(nuevasTareas));
        console.log(`⚡ Tarea agregada y guardada instantáneamente para ${nombreUsuario}`);
        setMostrarGuardado(true);
        setTimeout(() => setMostrarGuardado(false), 2000);
      } catch (error) {
        console.error('Error al guardar tarea:', error);
      }
    }
  };

  const eliminarTarea = (id) => {
    const nuevasTareas = tareas.filter(tarea => tarea.id !== id);
    setTareas(nuevasTareas);
    
    // Guardado inmediato
    try {
      localStorage.setItem(claveUsuario, JSON.stringify(nuevasTareas));
      console.log(`🗑️ Tarea eliminada y guardada instantáneamente para ${nombreUsuario}`);
      setMostrarGuardado(true);
      setTimeout(() => setMostrarGuardado(false), 2000);
    } catch (error) {
      console.error('Error al eliminar tarea:', error);
    }
  };

  const toggleCompletada = (id) => {
    const nuevasTareas = tareas.map(tarea => 
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    );
    setTareas(nuevasTareas);
    
    // Guardado inmediato
    try {
      localStorage.setItem(claveUsuario, JSON.stringify(nuevasTareas));
      console.log(`✅ Tarea actualizada y guardada instantáneamente para ${nombreUsuario}`);
      setMostrarGuardado(true);
      setTimeout(() => setMostrarGuardado(false), 2000);
    } catch (error) {
      console.error('Error al actualizar tarea:', error);
    }
  };

  return (
    <div className="form-container">
      {mostrarGuardado && (
        <div className="guardado-indicador">
          💾 Guardado automático
        </div>
      )}
      <h2 className="titulo-lista">Lista de Tareas 📝</h2>
      <div style={{ textAlign: 'center', marginBottom: '15px', fontSize: '14px', color: '#666' }}>
        {tareas.length > 0 ? `📊 ${tareas.length} tareas de ${nombreUsuario} guardadas automáticamente` : `📝 ${nombreUsuario}, agrega tu primera tarea`}
      </div>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Escribe una tarea"
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          className="input-field"
          style={{ flex: 1, minWidth: '200px' }}
        />
        <button onClick={agregarTarea} className="btn-bt21">Agregar</button>
        <button onClick={guardarTareas} className="btn-bt21" style={{ background: 'linear-gradient(45deg, #96CEB4, #4ECDC4)' }}>
          💾 Guardar
        </button>
      </div>

      {tareas.length === 0 ? (
        <div className="sin-tareas">
          No tienes tareas pendientes
        </div>
      ) : (
        <div className="lista-tareas">
          {tareas.map((tarea) => (
            <Tarea
              key={tarea.id}
              texto={tarea.texto}
              completada={tarea.completada}
              eliminarTarea={() => eliminarTarea(tarea.id)}
              toggleCompletada={() => toggleCompletada(tarea.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ListaTareas;
