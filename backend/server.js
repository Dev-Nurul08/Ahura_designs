import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function loadLeadData(preloadedLead) {
  if (preloadedLead) return preloadedLead;
  const leadFile = path.join(ROOT_DIR, 'lead.json');
  const raw = fs.readFileSync(leadFile, 'utf8');
  return JSON.parse(raw);
}

function ensureInquiriesStore(inquiriesPath) {
  const dir = path.dirname(inquiriesPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(inquiriesPath)) {
    fs.writeFileSync(inquiriesPath, '[]', 'utf8');
  }
}

function readInquiries(inquiriesPath) {
  try {
    ensureInquiriesStore(inquiriesPath);
    const raw = fs.readFileSync(inquiriesPath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeInquiriesAtomic(inquiriesPath, list) {
  ensureInquiriesStore(inquiriesPath);
  const tmpPath = `${inquiriesPath}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(list, null, 2), 'utf8');
  fs.renameSync(tmpPath, inquiriesPath);
}

function generateReferenceId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  const bytes = crypto.randomBytes(6);
  for (let i = 0; i < 6; i += 1) {
    code += chars[bytes[i] % chars.length];
  }
  return `AHR-${code}`;
}

function sanitizeText(value, maxLen = 500) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function createApp(options = {}) {
  const {
    preloadedLead = null,
    inquiriesPath = path.join(__dirname, 'data', 'inquiries.json'),
    serveStatic = true,
  } = options;

  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'ahura-dessigns-api',
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/studio', (_req, res) => {
    try {
      const lead = loadLeadData(preloadedLead);
      res.json(lead);
    } catch (err) {
      console.error('Error loading lead.json:', err);
      res.status(500).json({ error: 'Unable to load studio profile data.' });
    }
  });

  app.post('/api/inquiry', (req, res) => {
    const name = sanitizeText(req.body?.name, 120);
    const phone = sanitizeText(req.body?.phone, 32);
    const email = sanitizeText(req.body?.email, 160);
    const company = sanitizeText(req.body?.company, 140);
    const serviceCategory = sanitizeText(req.body?.serviceCategory, 120);
    const selectedItemsRaw = Array.isArray(req.body?.selectedItems)
      ? req.body.selectedItems
      : [];
    const selectedItems = selectedItemsRaw
      .map((item) => sanitizeText(String(item), 80))
      .filter(Boolean)
      .slice(0, 12);
    const message = sanitizeText(req.body?.message, 1500);

    const errors = {};
    if (name.length < 2) errors.name = 'Please enter your full name.';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (message.length < 5 && selectedItems.length === 0 && !serviceCategory) {
      errors.message = 'Please share a brief note or select a service.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ error: 'Validation failed', fields: errors });
    }

    const referenceId = generateReferenceId();
    const record = {
      referenceId,
      createdAt: new Date().toISOString(),
      status: 'Received',
      name,
      phone,
      email: email || null,
      company: company || null,
      serviceCategory: serviceCategory || 'General Design & Print',
      selectedItems,
      message,
    };

    try {
      const list = readInquiries(inquiriesPath);
      list.unshift(record);
      writeInquiriesAtomic(inquiriesPath, list);
      return res.status(201).json({
        referenceId,
        status: record.status,
        createdAt: record.createdAt,
        serviceCategory: record.serviceCategory,
        selectedItems: record.selectedItems,
        message: 'Inquiry received by Ahura Dessigns studio desk.',
      });
    } catch (err) {
      console.error('Failed to persist inquiry:', err);
      return res.status(500).json({ error: 'Unable to save inquiry right now. Please call us directly.' });
    }
  });

  app.get('/api/inquiries/:refId', (req, res) => {
    const refId = sanitizeText(req.params.refId, 32).toUpperCase();
    if (!/^AHR-[A-Z0-9]{6}$/.test(refId)) {
      return res.status(400).json({ error: 'Invalid reference ID format.' });
    }
    const list = readInquiries(inquiriesPath);
    const found = list.find((item) => item.referenceId === refId);
    if (!found) {
      return res.status(404).json({ error: 'No inquiry found with that reference ID.' });
    }
    // Non-PII public lookup response
    return res.json({
      referenceId: found.referenceId,
      status: found.status,
      createdAt: found.createdAt,
      serviceCategory: found.serviceCategory,
      selectedItems: found.selectedItems,
    });
  });

  if (serveStatic) {
    const distDir = path.join(ROOT_DIR, 'frontend', 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (req, res, next) => {
        if (req.path.startsWith('/api/')) return next();
        return res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  return app;
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === __filename;

if (isDirectRun) {
  const port = Number(process.env.PORT || 3001);
  const app = createApp({ serveStatic: true });
  app.listen(port, () => {
    console.log(`Ahura Dessigns server listening on http://localhost:${port}`);
  });
}
