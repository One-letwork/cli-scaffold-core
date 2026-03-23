#!/usr/bin/env node

// CLI-Scaffold-Core - Endpoint Generator
// Agents should use this to scaffold API endpoints

import * as fs from 'fs';
import * as path from 'path';

export function generateEndpoint(
  entityName: string,
  basePath: string,
  options = {}
) {
  const pascalName = entityName.charAt(0).toUpperCase() + entityName.slice(1);
  const routesPath = path.join(basePath, 'src', 'routes');

  if (!fs.existsSync(routesPath)) {
    fs.mkdirSync(routesPath, { recursive: true });
  }

  const routes = `// ${entityName} Routes
import { Router } from 'express';
import { ${pascalName}Controller } from '../controllers/${entityName}.controller';

const router = Router();
const controller = new ${pascalName}Controller();

router.post('/', (req, res) => controller.create(req, res));
router.get('/', (req, res) => controller.list(req, res));
router.get('/:id', (req, res) => controller.getById(req, res));
router.put('/:id', (req, res) => controller.update(req, res));
router.delete('/:id', (req, res) => controller.delete(req, res));

export default router;`;

  fs.writeFileSync(
    path.join(routesPath, `${entityName}.routes.ts`),
    routes
  );

  console.log(`✓ Routes scaffolded for '${entityName}'`);
}
