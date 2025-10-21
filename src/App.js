import { useState } from 'react';
import Login from './Login';
import ListaTareas from './ListaTareas';
import './styles.css';

function App() {
  const [logueado, setLogueado] = useState(false);

  return (
    <div className="app-container">
      <h1 className="titulo-principal">Gestor de Tareas 🚀</h1>
      
      <Login />
      
      {logueado && <ListaTareas />}
      
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <button 
          onClick={() => setLogueado(!logueado)}
          className="btn-bt21"
        >
          {logueado ? 'Cerrar Gestor' : 'Abrir Gestor de Tareas'}
        </button>
      </div>
    </div>
  );
}

export default App;
