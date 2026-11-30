// Production entry point (Hostinger / any Node host).
//
// This file is CommonJS on purpose (see deploy/package.json): Hostinger's
// LiteSpeed runtime loads the entry with require(), which cannot load ES
// modules on Node 18 (ERR_REQUIRE_ESM). The compiled server itself is ESM
// and is loaded with a dynamic import(), which works from CommonJS.
//
// The build normally runs on `npm install` (postinstall); if dist/ is
// missing, it is compiled here as a fallback.
const { existsSync } = require('node:fs');
const { execSync } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const entry = path.join(root, 'dist', 'server', 'SESAME', 'server', 'simpleStreamableHttp.js');

if (!existsSync(entry)) {
    console.log('Compiled server not found, building (npm run build)...');
    try {
        execSync('npm run build', { cwd: root, stdio: 'inherit' });
    } catch {
        console.error('Build failed. Check that dependencies are installed (npm install).');
        process.exit(1);
    }
}

import(pathToFileURL(entry).href).catch(error => {
    console.error('Failed to start MCP server:', error);
    process.exit(1);
});
