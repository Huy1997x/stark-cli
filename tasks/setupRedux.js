import fs from 'fs';
import path from 'path';
import { logger } from '../utils/logger.js';
export default function setupRedux(projectPath) {
  logger.info(`📦 Setting up Redux Toolkit...`);
  const storeContent = `
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {}
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
`;

  fs.mkdirSync(path.join(projectPath, 'src/store'), { recursive: true });
  fs.writeFileSync(path.join(projectPath, 'src/store/index.ts'), storeContent);
}
