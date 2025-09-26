import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { logger } from '../utils/logger.js';
import createProject from '../tasks/createProject.js';
import installDeps from '../tasks/installDeps.js';
import setupRedux from '../tasks/setupRedux.js';
import setupAxios from '../tasks/setupAxios.js';
import setupRoutes from '../tasks/setupRoutes.js';
import setupReactQuery from '../tasks/setupReactQuery.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default async function init(projectName) {
  const projectPath = path.join(process.cwd(), projectName);

  if (fs.existsSync(projectPath)) {
    console.error(`❌ Directory "${projectName}" already exists!`);
    process.exit(1);
  }

  try {
    // Step 1: create project
    createProject(projectName);

    // Step 2: cd project
    process.chdir(projectPath);

    // Step 3: install dependencies
    await installDeps();

    // Step 4: setup configs
    await setupRedux(projectPath);
    await setupAxios(projectPath);
    await setupRoutes(projectPath);
    await setupReactQuery(projectPath);

    logger.success(`Project "${projectName}" created successfully!`);
    logger.info(`\n👉 Next steps:
  cd ${projectName}
  npm run dev
`);
  } catch (err) {
    logger.error(err.message);
    process.exit(1);
  }
}
