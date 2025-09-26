#!/usr/bin/env node
import { program } from 'commander';
import init from '../commands/init.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pkg = JSON.parse(
  readFileSync(path.join(__dirname, '../package.json'), 'utf-8')
);
program
  .name('stark')
  .description('Custom CLI for React projects')
  .version(pkg.version);

program
  .command('init <project-name>')
  .description(
    'Initialize a new React project with Vite, Axios, Redux, Router, React Query'
  )
  .action(init);

program.parse(process.argv);
