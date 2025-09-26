import fs from 'fs';
import path from 'path';
import { logger } from '../utils/logger.js';
export default function setupAxios(projectPath) {
  logger.info(`\n📦 Setting up Axios interceptor...`);
  const axiosContent = `
import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 10000,
});

instance.interceptors.request.use(
  (config) => {
    // Add token here
    return config;
  },
  (error) => Promise.reject(error)
);

instance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default instance;
`;

  fs.writeFileSync(path.join(projectPath, 'src/axios.ts'), axiosContent);
}
