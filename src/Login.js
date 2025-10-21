import { useState } from 'react';

function Login({ onLogin, onLogout, usuarioActual }) {
  const [logueado, setLogueado] = useState(false);
  const [nombreUsuario, setNombreUsuario] = useState('');

  const handleLogin = () => {
    if (nombreUsuario.trim() !== '') {
      setLogueado(true);
      onLogin(nombreUsuario.trim());
    }
  };

  const handleLogout = () => {
    setLogueado(false);
    setNombreUsuario('');
    onLogout();
  };

  return (
    <div className="form-container">
      {logueado ? (
        <>
          <h2 className="titulo-bienvenida">Bienvenido de nuevo, {usuarioActual} 👋</h2>
          <div style={{ textAlign: 'center' }}>
            <button onClick={handleLogout} className="btn-bt21">Cerrar sesión</button>
          </div>
        </>
      ) : (
        <>
          <h2 className="titulo-bienvenida">Por favor inicia sesión</h2>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Escribe tu nombre"
              value={nombreUsuario}
              onChange={(e) => setNombreUsuario(e.target.value)}
              className="input-field"
              style={{ flex: 1, minWidth: '200px' }}
            />
            <button onClick={handleLogin} className="btn-bt21">Iniciar sesión</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Login;
