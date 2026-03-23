// CLI-Scaffold-Core - Module Generator
// Agents should use this to scaffold complete modules

import * as fs from 'fs';
import * as path from 'path';

export interface ModuleConfig {
  name: string;
  basePath: string;
  includeTests?: boolean;
  includeTypes?: boolean;
}

export function generateModule(config: ModuleConfig) {
  const { name, basePath, includeTests = true, includeTypes = true } = config;
  const modulePath = path.join(basePath, 'src', 'modules', name);

  // Create directory structure
  const dirs = [
    modulePath,
    path.join(modulePath, 'controllers'),
    path.join(modulePath, 'services'),
    path.join(modulePath, 'repositories'),
  ];

  if (includeTypes) dirs.push(path.join(modulePath, 'types'));
  if (includeTests) dirs.push(path.join(modulePath, '__tests__'));

  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  // Create index.ts
  const indexContent = `export * from './controllers';
export * from './services';
export * from './repositories';
${includeTypes ? "export * from './types';" : ''}
`;

  fs.writeFileSync(path.join(modulePath, 'index.ts'), indexContent);

  console.log(`✓ Module '${name}' scaffolded`);
}
