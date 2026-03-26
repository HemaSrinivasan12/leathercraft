import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    newSocket.on('notification', (data) => {
      setNotifications(prev => [...prev, data]);
    });

    newSocket.on('orderUpdate', (data) => {
      setNotifications(prev => [...prev, { message: `Order ${data.orderId} status: ${data.status}`, type: 'order' }]);
    });

    return () => newSocket.close();
  }, []);

  const sendNotification = (message) => {
    if (socket) {
      socket.emit('sendNotification', message);
    }
  };

  return (
    <SocketContext.Provider value={{ socket, notifications, setNotifications, sendNotification }}>
      {children}
    </SocketContext.Provider>
  );
};