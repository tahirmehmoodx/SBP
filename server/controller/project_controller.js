import {
  findAllProjects,
  findProjectById,
  findProjectBySlug,
  findProjectIdByTitle,
  insertProject,
  updateProjectById,
  deleteProjectById,
} from '../services/project_services.js';

export const getProjects = async (req, res) => {
  try {
    const projects = await findAllProjects();
    return res.json(projects);
  } catch (err) {
    console.error('Error fetching projects:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await findProjectById(id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    return res.json(project);
  } catch (err) {
    console.error('Error fetching project by ID:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getProjectBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const project = await findProjectBySlug(slug);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    return res.json(project);
  } catch (err) {
    console.error('Error fetching project by slug:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getProjectByTitle = async (req, res) => {
  try {
    const { title } = req.params;
    const projectId = await findProjectIdByTitle(title);

    if (!projectId) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const project = await findProjectById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    return res.json(project);
  } catch (err) {
    console.error('Error fetching project by title:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const createProject = async (req, res) => {
  try {
    const createdProject = await insertProject(req.body);
    return res.status(201).json(createdProject);
  } catch (err) {
    console.error('Error creating project:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProject = await updateProjectById(id, req.body);

    if (!updatedProject) {
      return res.status(404).json({ error: 'Project not found' });
    }

    return res.json(updatedProject);
  } catch (err) {
    console.error('Error updating project:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProject = await deleteProjectById(id);

    if (!deletedProject) {
      return res.status(404).json({ error: 'Project not found' });
    }

    return res.json(deletedProject);
  } catch (err) {
    console.error('Error deleting project:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};