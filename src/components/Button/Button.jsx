import React, { useState, useEffect } from 'react';
import './Button.css';

export const ThemeButton = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Esto cambia el fondo de TODA la página
    document.body.style.backgroundColor = isDark ? '#1a1a1a' : '#ffffff';
    document.body.style.color = isDark ? '#ffffff' : '#000000';
  }, [isDark]);

  return (
    <button 
      className={`myui-button ${isDark ? 'dark' : 'light'}`} 
      onClick={() => setIsDark(!isDark)}
    >
      Modo: {isDark ? 'Oscuro' : 'Claro'}
    </button>
  );
};