import fs from 'node:fs';
import path from 'node:path';
import { Pool } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config();

async function initSchema() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error('❌ Cannot initialize schema: DATABASE_URL is not set.');
    process.exit(1);
  }

  const schemaPath = path.resolve(process.cwd(), 'neon/schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  const pool = new Pool({ connectionString: databaseUrl });
  try {
    console.log('🛠️  Applying Neon PostgreSQL schema...');
    await pool.query(schemaSql);
    console.log('✅ Neon schema applied successfully!');
  } finally {
    await pool.end();
  }
}

initSchema().catch((err) => {
  console.error('❌ Schema initialization failed:', err);
  process.exit(1);
});
