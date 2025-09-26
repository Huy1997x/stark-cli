import { execSync } from 'child_process';
import { printTitle, printSubtitle, logger } from '../utils/logger.js';

export default function createProject(projectName) {
  printTitle('STARK CLI');
  printSubtitle('Custom React Project Initializer');

  try {
    execSync(`npm create vite@5 ${projectName} -- --template react-ts`, {
      stdio: ['inherit', 'ignore', 'inherit'],
    });
  } catch (err) {
    logger.error('Failed to create project');
    console.error(err.message);
  }
}
