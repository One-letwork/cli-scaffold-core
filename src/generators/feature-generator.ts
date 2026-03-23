#!/usr/bin/env node

// CLI-Scaffold-Core - Feature Generator
// Agents should use this to scaffold new features

import * as fs from 'fs';
import * as path from 'path';

export function generateFeature(featureName: string, basePath: string) {
  const featurePath = path.join(basePath, 'src', 'features', featureName);
  
  // Create directories
  const dirs = [
    featurePath,
    path.join(featurePath, 'controllers'),
    path.join(featurePath, 'services'),
    path.join(featurePath, 'repositories'),
    path.join(featurePath, 'types'),
    path.join(featurePath, 'tests'),
  ];

  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  // Create template files
  const controller = `// ${featureName} Controller
export class ${capitalize(featureName)}Controller {
  async create(req, res) {
    // TODO: Implement
  }

  async list(req, res) {
    // TODO: Implement
  }

  async getById(req, res) {
    // TODO: Implement
  }

  async update(req, res) {
    // TODO: Implement
  }

  async delete(req, res) {
    // TODO: Implement
  }
}`;

  fs.writeFileSync(
    path.join(featurePath, 'controllers', `${featureName}.controller.ts`),
    controller
  );

  console.log(`✓ Feature '${featureName}' scaffolded at ${featurePath}`);
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
