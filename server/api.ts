import express from 'express';
import dotenv from 'dotenv';
import { handleApiRequest } from './edgeApi';

dotenv.config();

export const app = express();
app.use(express.json());

app.use(async (req, res) => {
  try {
    const protocol = req.protocol || 'http';
    const host = req.get('host') || 'localhost';
    const url = `${protocol}://${host}${req.originalUrl}`;

    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (typeof value === 'string') headers.set(key, value);
      else if (Array.isArray(value)) headers.set(key, value.join(', '));
    }

    const hasBody = !['GET', 'HEAD', 'OPTIONS'].includes(req.method.toUpperCase());
    const webReq = new Request(url, {
      method: req.method,
      headers,
      body: hasBody && req.body !== undefined ? JSON.stringify(req.body) : undefined,
    });

    const webRes = await handleApiRequest(webReq, {
      DATABASE_URL: process.env.DATABASE_URL,
      JWT_SECRET: process.env.JWT_SECRET,
      INITIAL_ADMIN_EMAIL: process.env.INITIAL_ADMIN_EMAIL,
      INITIAL_ADMIN_PASSWORD: process.env.INITIAL_ADMIN_PASSWORD,
    });

    res.status(webRes.status);
    webRes.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });
    const text = await webRes.text();
    res.send(text);
  } catch (err: any) {
    console.error('Express bridge error:', err);
    res.status(500).json({ error: err?.message || 'Internal server error' });
  }
});
