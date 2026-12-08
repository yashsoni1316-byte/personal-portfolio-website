import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './src/app.js';
import { connectDatabase } from './src/config/db.js';
import { ensureDefaultProjects } from './src/seed/seedProjects.js';

// Default to 5001 on macOS to avoid AirPlay/AirTunes ControlCenter 403 conflicts on port 5000
const PORT = Number(process.env.PORT) || 5001;
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/yash_soni_portfolio';

async function startServer() {
  try {
    await connectDatabase(MONGODB_URI);
    console.log('Connected to MongoDB successfully.');

    if (process.env.AUTO_SEED !== 'false') {
      const result = await ensureDefaultProjects();
      if (result.seeded) {
        console.log(`Synced ${result.count} verified projects into MongoDB.`);
      }
    }

    const app = createApp();
    const server = app.listen(PORT, () => {
      console.log(`Portfolio API server running on http://localhost:${PORT}`);
    });

    const shutdown = async (signal) => {
      console.log(`\n${signal} received. Closing server and MongoDB connection...`);
      server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

startServer();
