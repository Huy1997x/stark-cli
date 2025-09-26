import { execSync } from 'child_process';
import { logger } from '../utils/logger.js';
export default function installDeps() {
  logger.info('📦 Installing dependencies...');
  execSync(
    'npm install axios react-redux @reduxjs/toolkit react-router-dom @tanstack/react-query',
    { stdio: 'inherit' }
  );
}
