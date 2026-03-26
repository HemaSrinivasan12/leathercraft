 import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { createServer } from 'http';
import { Server as SocketIO } from 'socket.io';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const server = createServer(app);
const io = new SocketIO(server, {
  cors: {
    origin: "http://localhost:5175",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/leathercraft')
.then(() => {
  console.log('✅ Connected to MongoDB - LeatherCraft Database');
  console.log('📍 Database: leathercraft');
  console.log('🌐 Server: mongodb://localhost:27017');
  console.log('📊 Collections: messages, formsubmissions, orders');
}).catch((err) => {
  console.error('❌ MongoDB connection error:', err.message);
  console.log('🔄 Falling back to in-memory storage for demo');
  console.log('💡 To fix: Make sure MongoDB is running on localhost:27017');
});

// Schemas
const messageSchema = new mongoose.Schema({
  user: String,
  text: String,
  timestamp: { type: Date, default: Date.now },
  isBot: { type: Boolean, default: false }
});

const formSubmissionSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  type: String, // contact, feedback, etc.
  timestamp: { type: Date, default: Date.now }
});

const orderSchema = new mongoose.Schema({
  orderId: String,
  customer: String,
  customerEmail: String,
  items: [{
    id: String,
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  total: Number,
  status: { type: String, default: 'Pending' },
  paymentMethod: String,
  deliveryAddress: String,
  phone: String,
  timestamp: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);
const FormSubmission = mongoose.model('FormSubmission', formSubmissionSchema);
const Order = mongoose.model('Order', orderSchema);

// Fallback in-memory storage
let messages = [];
let formSubmissions = [];
let orders = [];

// Enhanced bot response generator with contextual awareness
function generateBotResponse(userMessage, socketId) {
  const message = userMessage.toLowerCase();
  const currentTime = new Date().getHours();
  const greetingTime = currentTime < 12 ? 'Good morning' : currentTime < 17 ? 'Good afternoon' : 'Good evening';
  
  // Track conversation context
  if (!global.conversationContext) {
    global.conversationContext = {};
  }
  
  if (!global.conversationContext[socketId]) {
    global.conversationContext[socketId] = {
      messages: [],
      topic: null,
      stage: 'greeting'
    };
  }
  
  const context = global.conversationContext[socketId];
  context.messages.push(userMessage);
  
  // Keep only last 5 messages for context
  if (context.messages.length > 5) {
    context.messages = context.messages.slice(-5);
  }
  
  // Enhanced responses based on context
  if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
    context.stage = 'greeting';
    return `${greetingTime}! 👋 Welcome to LeatherCraft! I'm here to help you find the perfect leather goods. What brings you in today? Are you looking for something specific?`;
  } else if (message.includes('product') || message.includes('bag') || message.includes('leather') || message.includes('wallet')) {
    context.stage = 'product_inquiry';
    context.topic = 'products';
    return "Great choice! 🎒 We offer premium handmade leather products including bags, wallets, purses, and accessories. Each piece is crafted with genuine leather and attention to detail. What type of product interests you most?";
  } else if (message.includes('price') || message.includes('cost') || message.includes('expensive') || message.includes('how much')) {
    context.stage = 'price_inquiry';
    return "Great question about pricing! 💰 Our products range from ₹1,499 to ₹24,999 depending on the item and craftsmanship. Wallets start at ₹1,499, bags at ₹7,499, and premium collections at ₹15,999+. Every piece is an investment in quality that lasts for years. What's your budget range?";
  } else if (message.includes('shipping') || message.includes('delivery') || message.includes('ship')) {
    context.stage = 'shipping_inquiry';
    return "We offer worldwide shipping! 🌍 Free delivery on orders over ₹5,000 within India. Standard shipping takes 5-7 business days, express shipping 2-3 days. International shipping varies by location. Where would you like your order delivered?";
  } else if (message.includes('contact') || message.includes('support') || message.includes('help')) {
    context.stage = 'support_inquiry';
    return "I'm here to help! 🤝 For immediate assistance, you can reach our customer support at support@leathercraft.com or call +91 98765 43210 during business hours (9 AM - 8 PM). What specific help do you need right now?";
  } else if (message.includes('order') || message.includes('buy') || message.includes('purchase')) {
    context.stage = 'order_inquiry';
    return "Ready to order? 🛍️ Simply browse our products, add items to your cart, and proceed to checkout. We accept all major credit cards, debit cards, and digital payments. Your order will be carefully packaged and shipped within 24 hours! Would you like help finding something specific?";
  } else if (message.includes('return') || message.includes('refund') || message.includes('exchange')) {
    context.stage = 'return_inquiry';
    return "We stand behind our quality! 🛡️ We offer a 30-day return policy for all unused items in original packaging. Simply contact our support team, and we'll guide you through the return process. Your satisfaction is our priority! Is there an issue with your order?";
  } else if (message.includes('quality') || message.includes('material') || message.includes('genuine')) {
    context.stage = 'quality_inquiry';
    return "Quality is our hallmark! ✨ We use only 100% genuine leather sourced from certified suppliers. Each product undergoes rigorous quality checks and comes with a lifetime craftsmanship guarantee. Feel the difference! Would you like to know about our specific leather types?";
  } else if (message.includes('care') || message.includes('clean') || message.includes('maintain')) {
    context.stage = 'care_inquiry';
    return "Proper care ensures longevity! 🧴 Use leather conditioner every 3 months, avoid water exposure, store in a cool dry place, and gently clean with a soft cloth. We include care instructions with every purchase. Do you have a specific care concern?";
  } else if (message.includes('gift') || message.includes('present') || message.includes('wrap')) {
    context.stage = 'gift_inquiry';
    return "Perfect for gifting! 🎁 We offer beautiful gift wrapping and personalized messages. Leather items make timeless gifts for anniversaries, birthdays, and special occasions. Ask about our gift sets! Are you shopping for someone special?";
  } else if (message.includes('custom') || message.includes('personalize') || message.includes('engrave')) {
    context.stage = 'custom_inquiry';
    return "Make it uniquely yours! ✍️ We offer personalization services including initials, dates, and custom designs. Contact our team to discuss your custom requirements - we love bringing your vision to life! What would you like to personalize?";
  } else if (message.includes('thank') || message.includes('thanks')) {
    context.stage = 'gratitude';
    return "You're very welcome! 😊 Is there anything else I can help you with? We're committed to providing you with the best leather shopping experience!";
  } else if (message.includes('bye') || message.includes('goodbye') || message.includes('exit')) {
    context.stage = 'farewell';
    return "Thank you for chatting with LeatherCraft! 👋 Feel free to reach out anytime. We look forward to helping you find the perfect leather piece. Have a wonderful day!";
  } else if (context.stage === 'greeting' && context.messages.length === 1) {
    return "Nice to meet you! 😊 I'm here to help you explore our premium leather collection. Are you looking for bags, wallets, accessories, or something else specific?";
  } else if (context.stage === 'product_inquiry') {
    return "Based on your interest, let me help you narrow it down! 🎯 Do you prefer everyday use items, special occasion pieces, or gifts? Also, what's most important to you - style, functionality, or price?";
  } else if (context.stage === 'price_inquiry') {
    return "I understand price is important! 💡 Consider that our leather items last 10+ years with proper care. We also offer EMI options for purchases above ₹3,000. Would you like to see items in your preferred price range?";
  } else {
    return "Thank you for your question! 🤔 I'm here to help with information about our premium leather products, orders, shipping, returns, or any other inquiries. Could you please provide more details about what you'd like to know? For example: 'Tell me about bags' or 'What are your prices?'";
  }
}

// Generate contextual follow-up suggestions
function generateFollowUpSuggestions(userMessage) {
  const message = userMessage.toLowerCase();
  const suggestions = [];
  
  if (message.includes('bag')) {
    suggestions.push('Show me tote bags', 'What about wallets?', 'Tell me about your premium collection');
  } else if (message.includes('wallet')) {
    suggestions.push('Show me leather belts', 'What bags do you have?', 'Tell me about gift options');
  } else if (message.includes('price')) {
    suggestions.push('What are your best sellers?', 'Do you have discounts?', 'Tell me about shipping');
  } else if (message.includes('shipping')) {
    suggestions.push('What are your return policies?', 'How long does delivery take?', 'Do you ship internationally?');
  } else {
    suggestions.push('Tell me about your products', 'What are your prices?', 'How can I place an order?');
  }
  
  return suggestions.slice(0, 3); // Return max 3 suggestions
}

// Socket.IO connection
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Join user to personal room for targeted messages
  socket.join(`user_${socket.id}`);

  // Send welcome message when user connects
  socket.emit('botMessage', {
    user: 'Bot',
    text: "Hello! 👋 Welcome to LeatherCraft! I'm here to help you find the perfect leather goods. Ask me about our products, pricing, shipping, or anything else!",
    timestamp: new Date(),
    isBot: true,
    isWelcome: true
  });

  // Handle user messages
  socket.on('chatMessage', async (data) => {
    try {
      // Save user message to MongoDB
      const userMessage = new Message({
        user: data.user || 'User',
        text: data.text,
        timestamp: data.timestamp || new Date(),
        isBot: false,
        socketId: socket.id
      });
      
      try {
        await userMessage.save();
        console.log('Chat message saved to MongoDB:', userMessage);
      } catch (dbError) {
        console.log('MongoDB save failed, using memory:', dbError.message);
        messages.push(userMessage.toObject());
      }

      // Emit user message to all clients
      io.emit('chatMessage', userMessage.toObject());

      // Show typing indicator
      io.emit('botTyping', {
        isTyping: true,
        botName: 'LeatherCraft Assistant'
      });

      // Generate contextual bot response
      const botResponse = generateBotResponse(data.text, socket.id);
      
      // Simulate thinking time for realistic interaction
      const thinkingTime = Math.random() * 2000 + 1000; // 1-3 seconds
      
      setTimeout(async () => {
        // Hide typing indicator
        io.emit('botTyping', {
          isTyping: false,
          botName: 'LeatherCraft Assistant'
        });

        const botMessage = new Message({
          user: 'Bot',
          text: botResponse,
          timestamp: new Date(),
          isBot: true,
          socketId: socket.id,
          messageId: `bot_${Date.now()}_${socket.id}`
        });

        try {
          await botMessage.save();
          console.log('Bot response saved to MongoDB:', botMessage);
        } catch (dbError) {
          console.log('MongoDB save failed, using memory:', dbError.message);
          messages.push(botMessage.toObject());
        }

        // Emit bot response to all clients
        io.emit('chatMessage', botMessage.toObject());

        // Send personalized follow-up suggestions
        setTimeout(() => {
          const suggestions = generateFollowUpSuggestions(data.text);
          if (suggestions.length > 0) {
            socket.emit('botSuggestions', {
              suggestions: suggestions,
              timestamp: new Date()
            });
          }
        }, 500);

      }, thinkingTime);

    } catch (error) {
      console.error('Error handling chat message:', error);
      socket.emit('errorMessage', {
        text: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      });
    }
  });

  // Handle typing indicators from users
  socket.on('userTyping', (data) => {
    socket.broadcast.emit('userTyping', {
      userId: socket.id,
      isTyping: data.isTyping,
      userName: data.userName || 'Someone'
    });
  });

  // Handle message reactions
  socket.on('messageReaction', (data) => {
    io.emit('messageReaction', {
      messageId: data.messageId,
      reaction: data.reaction,
      userId: socket.id,
      timestamp: new Date()
    });
  });

  // Handle chat history request
  socket.on('getChatHistory', async () => {
    try {
      const history = await Message.find().sort({ timestamp: 1 }).limit(50);
      socket.emit('chatHistory', history);
    } catch (error) {
      console.log('MongoDB query failed, using memory:', error.message);
      socket.emit('chatHistory', messages.sort((a, b) => a.timestamp - b.timestamp));
    }
  });

  // Handle user disconnection
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    
    // Send goodbye message if user was active
    socket.broadcast.emit('systemMessage', {
      text: 'User left the chat',
      type: 'user_disconnected',
      timestamp: new Date()
    });
  });

  // Handle chat end
  socket.on('endChat', () => {
    const goodbyeMessage = {
      user: 'Bot',
      text: "Thank you for chatting with LeatherCraft! 🛍️ Feel free to come back anytime. Have a wonderful day!",
      timestamp: new Date(),
      isBot: true,
      isGoodbye: true
    };
    
    socket.emit('botMessage', goodbyeMessage);
    
    // Save goodbye message
    try {
      const botMessage = new Message(goodbyeMessage);
      botMessage.save();
    } catch (error) {
      messages.push(goodbyeMessage);
    }
  });
});

// API Routes
app.get('/api/health', (req, res) => {
  const mongoStatus = mongoose.connection.readyState;
  const statusText = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  
  res.json({
    status: 'ok',
    mongodb: {
      connected: mongoStatus === 1,
      state: statusText[mongoStatus],
      database: mongoose.connection.name || 'leathercraft'
    },
    storage: mongoStatus === 1 ? 'mongodb' : 'memory',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/messages', async (req, res) => {
  try {
    const messages = await Message.find().sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    console.log('MongoDB query failed, using memory:', error.message);
    res.json(messages.sort((a, b) => a.timestamp - b.timestamp));
  }
});

app.post('/api/form-submit', async (req, res) => {
  try {
    const { name, email, message, type } = req.body;
    
    const submission = new FormSubmission({
      name,
      email,
      message,
      type: type || 'contact'
    });
    
    try {
      await submission.save();
      console.log('Form submission saved to MongoDB:', submission);
    } catch (dbError) {
      console.log('MongoDB save failed, using memory:', dbError.message);
      formSubmissions.push({
        name,
        email,
        message,
        type: type || 'contact',
        timestamp: new Date()
      });
    }
    
    // Emit notification for new form submission
    io.emit('notification', {
      message: `New ${type || 'contact'} submission from ${name}`,
      type: 'form'
    });
    
    res.status(201).json({ success: true, message: 'Form submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/form-submissions', async (req, res) => {
  try {
    const submissions = await FormSubmission.find().sort({ timestamp: -1 });
    res.json(submissions);
  } catch (error) {
    console.log('MongoDB query failed, using memory:', error.message);
    res.json(formSubmissions.sort((a, b) => b.timestamp - a.timestamp));
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { orderId, customer, customerEmail, items, total, paymentMethod, deliveryAddress, phone } = req.body;
    
    const newOrder = new Order({
      orderId,
      customer,
      customerEmail,
      items,
      total,
      paymentMethod,
      deliveryAddress,
      phone,
      status: 'confirmed'
    });
    
    try {
      await newOrder.save();
      console.log('Order saved to MongoDB:', newOrder);
    } catch (dbError) {
      console.log('MongoDB save failed, using memory:', dbError.message);
      orders.push({
        orderId,
        customer,
        customerEmail,
        items,
        total,
        paymentMethod,
        deliveryAddress,
        phone,
        status: 'confirmed',
        timestamp: new Date()
      });
    }
    
    // Emit notification for new order
    io.emit('notification', {
      message: `New order ${orderId} from ${customer}`,
      type: 'order'
    });
    
    io.emit('orderUpdate', {
      orderId,
      status: 'confirmed'
    });
    
    res.status(201).json({ success: true, orderId, message: 'Order placed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ timestamp: -1 });
    res.json(orders);
  } catch (error) {
    console.log('MongoDB query failed, using memory:', error.message);
    res.json(orders.sort((a, b) => b.timestamp - a.timestamp));
  }
});

app.put('/api/orders/:orderId/status', async (req, res) => {
  try {
    const { status } = req.body;
    const { orderId } = req.params;
    
    try {
      const updatedOrder = await Order.findOneAndUpdate(
        { orderId }, 
        { status }, 
        { new: true }
      );
      
      if (updatedOrder) {
        io.emit('orderUpdate', {
          orderId,
          status
        });
        
        res.json({ success: true, order: updatedOrder });
      } else {
        // Fallback to memory
        const memoryOrder = orders.find(o => o.orderId === orderId);
        if (memoryOrder) {
          memoryOrder.status = status;
          io.emit('orderUpdate', {
            orderId,
            status
          });
          res.json({ success: true, order: memoryOrder });
        } else {
          res.status(404).json({ error: 'Order not found' });
        }
      }
    } catch (dbError) {
      console.log('MongoDB update failed, using memory:', dbError.message);
      const memoryOrder = orders.find(o => o.orderId === orderId);
      if (memoryOrder) {
        memoryOrder.status = status;
        io.emit('orderUpdate', {
          orderId,
          status
        });
        res.json({ success: true, order: memoryOrder });
      } else {
        res.status(404).json({ error: 'Order not found' });
      }
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin order status update endpoint
app.patch('/api/admin/orders/:orderId/status', async (req, res) => {
  try {
    const { status } = req.body;
    const { orderId } = req.params;
    
    try {
      const updatedOrder = await Order.findOneAndUpdate(
        { orderId }, 
        { status }, 
        { new: true }
      );
      
      if (updatedOrder) {
        io.emit('orderUpdate', {
          orderId,
          status
        });
        
        res.json({ success: true, order: updatedOrder });
      } else {
        // Fallback to memory
        const memoryOrder = orders.find(o => o.orderId === orderId);
        if (memoryOrder) {
          memoryOrder.status = status;
          io.emit('orderUpdate', {
            orderId,
            status
          });
          res.json({ success: true, order: memoryOrder });
        } else {
          res.status(404).json({ error: 'Order not found' });
        }
      }
    } catch (dbError) {
      console.log('MongoDB update failed, using memory:', dbError.message);
      const memoryOrder = orders.find(o => o.orderId === orderId);
      if (memoryOrder) {
        memoryOrder.status = status;
        io.emit('orderUpdate', {
          orderId,
          status
        });
        res.json({ success: true, order: memoryOrder });
      } else {
        res.status(404).json({ error: 'Order not found' });
      }
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get order status endpoint
app.get('/api/orders/:orderId/status', async (req, res) => {
  try {
    const { orderId } = req.params;
    
    try {
      const order = await Order.findOne({ orderId });
      if (order) {
        res.json({ status: order.status });
      } else {
        // Fallback to memory
        const memoryOrder = orders.find(o => o.orderId === orderId);
        if (memoryOrder) {
          res.json({ status: memoryOrder.status });
        } else {
          res.status(404).json({ error: 'Order not found' });
        }
      }
    } catch (dbError) {
      console.log('MongoDB query failed, using memory:', dbError.message);
      const memoryOrder = orders.find(o => o.orderId === orderId);
      if (memoryOrder) {
        res.json({ status: memoryOrder.status });
      } else {
        res.status(404).json({ error: 'Order not found' });
      }
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
