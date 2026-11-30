// Production entry point (Hostinger / any Node host).
// Runs the compiled MCP server. Build first with: npm run build
import { existsSync } from 'node:fs';

const entry = new URL('./dist/server/SESAME/server/simpleStreamableHttp.js', import.meta.url);

if (!existsSync(entry)) {
    console.error('Compiled server not found at dist/server/. Run "npm run build" before "npm start".');
    process.exit(1);
}

await import(entry.href);
