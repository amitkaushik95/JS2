const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const remedyRoutes = require('./routes/remedies');

const app = express();
app.use(cors());
app.use(express.json());
// Serve frontend static files from the project root
app.use('/', express.static(path.join(__dirname, '..', '..')));

app.get('/', (req, res) => res.json({ ok: true, message: 'JyotishMiracle Phase2 API' }));

app.use('/api/auth', authRoutes);
app.use('/api/remedies', remedyRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGODB_URI || 'mongodb+srv://amit:amit@124507@cluster0.ff2unwj.mongodb.net/?appName=Cluster0';

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('DB connection error', err);
    process.exit(1);
  });
