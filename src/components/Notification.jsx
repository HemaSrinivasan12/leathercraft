import React from 'react';
import { useSocket } from '../context/SocketContext';

const Notification = () => {
  const { notifications, setNotifications } = useSocket();

  const removeNotification = (index) => {
    setNotifications(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 1000 }}>
      {notifications.map((notif, index) => (
        <div key={index} style={{
          background: 'lightblue',
          padding: '10px',
          marginBottom: '10px',
          borderRadius: '5px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span>{notif.message}</span>
          <button onClick={() => removeNotification(index)}>×</button>
        </div>
      ))}
    </div>
  );
};

export default Notification;