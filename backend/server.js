/*
require('dotenv').config();
const app = require('./src/app');
const logger = require('./src/middleware/winston.logger');

app.listen(process.env.APP_PORT || 5000, () => {
  logger.info(`App server running on: ${process.env.APP_BASE_URL}`);
});
*/
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB bağlantısı
mongoose
  .connect('mongodb://localhost:27017/hotel', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    // MongoDB connected successfully
  })
  .catch(() => {
    // MongoDB connection error
  });

// Basit Room modeli
const RoomSchema = new mongoose.Schema({
  name: String,
  price: Number
});
const Room = mongoose.model('Room', RoomSchema);

// Endpoint: tüm odaları getir
app.get('/api/rooms', async (req, res) => {
  const rooms = await Room.find();
  res.json(rooms);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  // Backend server started
});
