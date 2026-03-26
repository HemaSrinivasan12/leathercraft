require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const { Server } = require('socket.io');

// routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');
const contactRoutes = require('./routes/contactRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const Product = require('./models/Product');
const seedCatalog = require('./seed/catalog');
const { initSocket } = require('./socket/socketManager');

const app = express();
const server = http.createServer(app);

// ================= MIDDLEWARE =================
app.use(
  cors({
    origin: (origin, callback) => {
      // allow non-browser clients (no Origin) and local dev ports (Vite auto-increments)
      if (!origin) return callback(null, true);
      if (/^http:\/\/localhost:517\d$/.test(origin)) return callback(null, true);
      return callback(new Error(`CORS blocked origin: ${origin}`), false);
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// ================= ROUTES =================
app.get('/', (_req, res) => {
  res.json({ message: 'LeatherCraft API running 🚀' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/feedback', feedbackRoutes);

// ================= CONFIG =================
const PORT = parseInt(process.env.PORT) || 5000;
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/leather_craft';

// ================= SOCKET.IO =================
const io = new Server(server, {
  cors: {
    origin: true,
    credentials: true,
  },
});
initSocket(io);

// ================= DB + SERVER =================
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    // Seed products once (so orders can be placed)
    Product.countDocuments()
      .then((count) => {
        if (count === 0) {
          return Product.insertMany(seedCatalog, { ordered: true })
            .then(() => console.log(`✅ Seeded ${seedCatalog.length} products`))
            .catch((err) => console.error('❌ Seed products error:', err));
        }
        return null;
      })
      .catch((err) => console.error('❌ Seed check error:', err));
    server.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
    server.on('error', (err) => {
      if (err && err.code === 'EADDRINUSE') {
        console.error(
          `❌ Port ${PORT} is already in use. Stop the other process and restart.`
        );
        return;
      }
      console.error('❌ Server error:', err);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
  });
  app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});