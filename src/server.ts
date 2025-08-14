import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './app';
import { connectDB } from './config/db';

dotenv.config();

const PORT = process.env.PORT || 9000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

  app.get('/healthCheck', (req, res) => {
  res.send('This endpoint works out — its always healthy');
  });
});