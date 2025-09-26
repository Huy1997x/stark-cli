import fs from 'fs';
import path from 'path';
import { logger } from '../utils/logger.js';
export default function setupReactQuery(projectPath) {
  logger.info(`\n📦 Adding React Query client...`);
  const queryClientContent = `
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient();
`;

  fs.writeFileSync(
    path.join(projectPath, 'src/queryClient.ts'),
    queryClientContent
  );
}
