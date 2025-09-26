import fs from 'fs';
import path from 'path';
import { logger } from '../utils/logger.js';
export default function setupRoutes(projectPath) {
  logger.info(`📦 Creating routes.tsx...`);
  const routesContent = `
import { createBrowserRouter } from "react-router-dom";
import App from "./App";

const router = createBrowserRouter([
  { path: "/", element: <App /> }
]);

export default router;
`;
  fs.writeFileSync(path.join(projectPath, 'src/routes.tsx'), routesContent);
}
