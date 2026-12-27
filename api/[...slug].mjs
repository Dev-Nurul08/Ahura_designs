import fs from 'node:fs';
import path from 'node:path';
import { createApp } from '../backend/server.js';

const leadPath = path.resolve(process.cwd(), 'lead.json');
let preloadedLead = null;
try {
  preloadedLead = JSON.parse(fs.readFileSync(leadPath, 'utf8'));
} catch (err) {
  console.error('Failed to preload lead.json:', err);
}

const app = createApp({
  preloadedLead,
  inquiriesPath: '/tmp/ahura-dessigns-inquiries.json',
  serveStatic: false,
});

export default app;
