#!/usr/bin/env node

import { Command } from 'commander';
import { generateCommit } from './commands/commit.js';
import { generateShellCommand } from './commands/shell.js';
import { generateReadme } from './commands/readme.js';
import packageJson from './package.json' with { type: 'json' };

const program = new Command();

program
  .name('dev-pilot')
  .description('An AI-powered command-line assistant for developers.')
  .version(packageJson.version);

program
  .command('commit')
  .description('Generate a commit message based on staged changes.')
  .action(generateCommit);

program
  .command('shell <description>')
  .description('Generate a shell command from a natural language description.')
  .action(generateShellCommand);

program
  .command('readme')
  .description('Generate a README.md file by analyzing the project.')
  .action(generateReadme);

program.parse(process.argv);