// backend/src/testProjectQuery.ts
import { getAllProjects } from './projectModel';
import dotenv from 'dotenv';

dotenv.config();

(async () => {
  const projects = await getAllProjects();
  console.log(projects);
})();
