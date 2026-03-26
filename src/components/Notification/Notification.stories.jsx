import { Notification } from './Notification';
import { useState } from 'react';

export default {
  title: 'MYUI/Notification',
  component: Notification,
};

export const PruebaDeNotificacion = {
  render: () => {
    const [visible, setVisible] = useState(false);
    return (
      <>
        <button onClick={() => setVisible(true)}>Probar Notificación</button>
        <Notification 
          message="¡Acción realizada con éxito! 🎉" 
          show={visible} 
          onClose={() => setVisible(false)} 
        />
      </>
    );
  }
};