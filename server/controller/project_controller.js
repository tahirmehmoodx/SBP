import { fetchAllProjects } from '../services/project_services.js';

export const getAllProjects = async (req, res) => {
    try {
        const projects = await fetchAllProjects();
        res.json(projects);
    } catch (err) {
        console.error('Error fetching projects:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }  
};