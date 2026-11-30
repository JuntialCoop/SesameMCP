// Production entry point (Hostinger / any Node host).
// Runs the compiled MCP server. The build normally runs automatically on
// `npm install` (postinstall); if dist/ is missing, it is compiled here.
// No top-level await: some hosts load the entry file with require().
import { existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const entry = new URL('./dist/server/SESAME/server/simpleStreamableHttp.js', import.meta.url);

if (!existsSync(entry)) {
    console.log('Compiled server not found, building (npm run build)...');
    try {
        execSync('npm run build', { cwd: root, stdio: 'inherit' });
    } catch {
        console.error('Build failed. Check that dependencies are installed (npm install).');
        process.exit(1);
    }
}

import(entry.href).catch(error => {
    console.error('Failed to start MCP server:', error);
    process.exit(1);
});
