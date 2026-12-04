import { query } from '../config/db.js';

export const fetchAllProjects = async () => {
    const result = await query('SELECT * FROM projects');
    return result.rows;
};