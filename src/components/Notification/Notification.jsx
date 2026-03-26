import React, { useEffect } from 'react';
import './Notification.css';

export const Notification = ({ message, show, onClose }) => {
  useEffect(() => {
    if (show) {
      // La notificación se cierra sola después de 3 segundos
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="myui-notification">
      <span>{message}</span>
      <button onClick={onClose} className="close-btn">×</button>
    </div>
  );
};