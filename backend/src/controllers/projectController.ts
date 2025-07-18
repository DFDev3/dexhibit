import { Request, Response } from 'express';
import { getAllProjects } from '../models/projectModel';

export async function getAllProjectsHandler(req: Request, res: Response) {
  try {
    const projects = await getAllProjects();
    res.status(200).json(projects);
  } catch (error) {
    console.error('Error getting projects:', error);
    res.status(500).json({ message: 'Failed to fetch projects' });
  }
}
