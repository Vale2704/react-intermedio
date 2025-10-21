function Tarea({ texto, completada, eliminarTarea, toggleCompletada }) {
  return (
    <div className={`tarea-item ${completada ? 'tarea-completada' : ''}`}>
      <span className="tarea-texto">
        {texto}
      </span>
      <div>
        <button onClick={toggleCompletada} className="btn-accion btn-completar">✔</button>
        <button onClick={eliminarTarea} className="btn-accion btn-eliminar">❌</button>
      </div>
    </div>
  );
}

export default Tarea;
