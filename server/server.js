
import express from 'express';
import os from 'os';
import dotenv from 'dotenv';
// Routes
import skillRouter from './routes/skill_routes.js';
import projectRouter from './routes/project_routes.js';
import educationRouter from './routes/education_routes.js';
import certificateRouter from './routes/certificate_router.js';
import contactRouter from './routes/contact_routes.js';
import messageRouter from './routes/message_routes.js';


dotenv.config();



const app = express();
const port = process.env.PORT;
const localIP = Object.values(os.networkInterfaces()).flat().find((net)=> net.family === 'IPv4' && !net.internal)?.address || 'localhost';

app.use('/skills', skillRouter);
app.use('/projects', projectRouter);
app.use('/educations', educationRouter);
app.use('/certificates', certificateRouter);
app.use('/contact', contactRouter)
app.use('/messages', messageRouter)

app.get('/', (req, res) => {
 res.send('<a><h1>Welcome to the Portfolio API</h1></a><p>Use the following endpoints:</p><ul><li><a href="/skills">/skills</a> - Get all skills</li><li><a href="/projects">/projects</a> - Get all projects</li></ul>');
});





app.listen(port, () => {
  console.log(`Server is running on http://${localIP}:${port}`);
});