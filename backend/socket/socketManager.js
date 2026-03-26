const { attachIO } = require('./socketEvents');

// in-memory chat history
const chatHistory = [];

exports.initSocket = (io) => {
  attachIO(io);

  io.on('connection', (socket) => {
    // chat: send history
    socket.on('getChatHistory', () => {
      socket.emit('chatHistory', chatHistory);
    });

    socket.on('chatMessage', (msg) => {
      const message = {
        ...msg,
        isBot: false,
        timestamp: msg.timestamp || new Date(),
      };
      chatHistory.push(message);
      io.emit('chatMessage', message);

      // simple bot echo with suggestions
      const botTypingPayload = { isTyping: true };
      io.emit('botTyping', botTypingPayload);

      setTimeout(() => {
        io.emit('botTyping', { isTyping: false });
        const botMsg = {
          text: 'Thanks for your message! Our team will get back to you shortly.',
          isBot: true,
          timestamp: new Date(),
        };
        chatHistory.push(botMsg);
        io.emit('botMessage', botMsg);
        io.emit('botSuggestions', {
          suggestions: [
            'Show me leather bags',
            'What is the delivery time?',
            'Do you offer custom designs?',
          ],
        });
      }, 800);
    });

    socket.on('userTyping', (data) => {
      socket.broadcast.emit('userTyping', data);
    });

    socket.on('messageReaction', (_payload) => {
      // placeholder – could broadcast reactions
    });

    socket.on('sendNotification', (message) => {
      io.emit('notification', { message, createdAt: new Date() });
    });

    socket.on('endChat', () => {
      const sysMsg = {
        text: 'Chat ended by user.',
        type: 'system',
        timestamp: new Date(),
      };
      chatHistory.push(sysMsg);
      io.emit('systemMessage', sysMsg);
    });
  });
};

