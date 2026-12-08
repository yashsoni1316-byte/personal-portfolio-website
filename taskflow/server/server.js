require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const connectDB = require('./src/config/db');
const createApp = require('./src/app');
const { getAllowedOrigins } = require('./src/app');

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  if (!process.env.JWT_SECRET) {
    console.error('Fatal Error: JWT_SECRET environment variable is missing.');
    process.exit(1);
  }

  await connectDB();

  const app = createApp();
  const server = http.createServer(app);

  const io = new Server(server, {
    cors: {
      origin: getAllowedOrigins(),
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
      credentials: true,
    },
  });

  // Authenticate Socket.IO connections with JWT and scope updates to the user's room
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) {
        return next(new Error('Authentication token required'));
      }
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      return next();
    } catch (_err) {
      return next(new Error('Invalid authentication token'));
    }
  });

  io.on('connection', (socket) => {
    const roomName = `user:${socket.userId}`;
    socket.join(roomName);
    socket.emit('socket:connected', { status: 'connected' });
  });

  app.set('io', io);

  server.listen(PORT, () => {
    console.log(`TaskFlow server running on http://localhost:${PORT}`);
  });

  const gracefulShutdown = async (signal) => {
    console.log(`Received ${signal}. Closing TaskFlow server...`);
    io.close();
    server.close(async () => {
      await mongoose.connection.close();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
};

startServer().catch((err) => {
  console.error('Failed to start TaskFlow server:', err.message);
  process.exit(1);
});
