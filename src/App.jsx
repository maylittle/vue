import React, { useState } from 'react';
import './App.css';

// SIMULACIÓN DE TUS COMPONENTES
const MyInput = ({ label, error }) => (
  <div style={{ marginBottom: '15px', textAlign: 'left' }}>
    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{label}</label>
    <input 
      style={{ 
        width: '100%', padding: '10px', borderRadius: '8px', 
        border: error ? '2px solid #ff4d4d' : '1px solid #ccc',
        outline: 'none'
      }} 
      placeholder="Escribe algo..."
    />
    {error && <span style={{ color: '#ff4d4d', fontSize: '12px' }}>{error}</span>}
  </div>
);

const MyToast = ({ visible }) => (
  <div style={{
    position: 'fixed', top: '20px', right: visible ? '20px' : '-300px',
    backgroundColor: '#4CAF50', color: 'white', padding: '15px 25px',
    borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    transition: 'all 0.5s ease', zIndex: 1000
  }}>
    ✅ ¡Acción realizada con éxito!
  </div>
);

function App() {
  const [showToast, setShowToast] = useState(false);

  const handleAction = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000); // Se oculta tras 3 segundos
  };

  return (
    <div className="panel-container">
      <MyToast visible={showToast} />
      
      <div className="jean-card" style={{ background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', width: '350px' }}>
        <h2 style={{ color: '#333' }}>Registro de Usuario</h2>
        
        <MyInput label="Nombre de usuario" />
        <MyInput label="Correo Electrónico" error="El correo no es válido" />
        
        <button 
          onClick={handleAction}
          className="jean-btn" 
          style={{ width: '100%', marginTop: '10px' }}
        >
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}

export default App;