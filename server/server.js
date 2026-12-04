
import express from 'express';
import os from 'os';
import dotenv from 'dotenv';
// Routes
import skillRouter from './routes/skill_routes.js';
import projectRouter from './routes/project_routes.js';

dotenv.config();



const app = express();
const port = process.env.PORT;
const localIP = Object.values(os.networkInterfaces()).flat().find((net)=> net.family === 'IPv4' && !net.internal)?.address || 'localhost';

app.use('/skills', skillRouter);
app.use('/projects', projectRouter);

app.get('/', (req, res) => {
  res.json({ message: 'home Routes available' });
});





app.listen(port, () => {
  console.log(`Server is running on http://${localIP}:${port}`);
});