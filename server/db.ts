import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config();

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.warn(
    '⚠️ [Neon DB] DATABASE_URL is not set in environment. Set DATABASE_URL in .env to connect to your Neon database.'
  );
}

// SQL query executor
export const sql = databaseUrl
  ? neon(databaseUrl)
  : (async (query: string | TemplateStringsArray, ...params: any[]) => {
      console.warn('⚠️ [Neon DB] Executed query while DATABASE_URL is not configured:', query);
      return [];
    }) as any;

export function isDbConnected(): boolean {
  return Boolean(process.env.DATABASE_URL);
}
