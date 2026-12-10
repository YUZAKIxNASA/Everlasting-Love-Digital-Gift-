import crypto from 'node:crypto';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { getConfiguredPasscode } from './src/config/secretCode.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Lightweight in-memory rate limiter for passcode guesses
interface AttemptRecord {
  count: number;
  resetAt: number;
}
const attemptStore = new Map<string, AttemptRecord>();
const MAX_ATTEMPTS_PER_WINDOW = 20;
const WINDOW_MS = 60_000;

function verifyPasscodeConstantTime(input: string, expected: string): boolean {
  const hashInput = crypto.createHash('sha256').update(input).digest();
  const hashExpected = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(hashInput, hashExpected) && input.length === expected.length;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  // Returns non-secret keypad metadata (expected digit count) without leaking the code
  app.get('/api/lock-meta', (_req, res) => {
    const code = getConfiguredPasscode();
    res.json({
      codeLength: code.length,
      serverVerified: true,
    });
  });

  // Server-side secret passcode verification
  app.post('/api/verify-code', (req, res) => {
    const clientIp = req.ip || 'local';
    const now = Date.now();
    const record = attemptStore.get(clientIp);

    if (record && now < record.resetAt) {
      if (record.count >= MAX_ATTEMPTS_PER_WINDOW) {
        res.status(429).json({
          unlocked: false,
          message: 'Too many tries — take a tiny breath and try again in a moment!',
        });
        return;
      }
      record.count += 1;
    } else {
      attemptStore.set(clientIp, { count: 1, resetAt: now + WINDOW_MS });
    }

    const rawCode = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
    if (!/^\d{1,12}$/.test(rawCode)) {
      res.status(400).json({
        unlocked: false,
        message: 'Please enter numbers on the keypad first.',
      });
      return;
    }

    const expected = getConfiguredPasscode();
    const isValid = verifyPasscodeConstantTime(rawCode, expected);

    if (isValid) {
      attemptStore.delete(clientIp);
      res.json({ unlocked: true });
      return;
    }

    res.status(401).json({
      unlocked: false,
      message: 'Incorrect secret code.',
    });
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Birthday surprise server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
