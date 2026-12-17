import { drizzle } from 'drizzle-orm/node-postgres';
import pkg from 'pg';
const { Pool } = pkg;
import * as schema from './schema.ts';
import * as dotenv from 'dotenv';
dotenv.config();

const isProd = process.env.NODE_ENV === 'production';

const poolConfig = {
  host: process.env.SQL_HOST || '/app/cloudsql/skilled-answer-q4cnq:asia-south1:ai-studio-bd319311',
  user: process.env.SQL_USER || 'ai_studio_app_user',
  password: process.env.SQL_PASSWORD || 'P^FhgAdzE5QWsJ$~',
  database: process.env.SQL_DB_NAME || (isProd ? 'cloud_sql_production_database' : 'cloud_sql_development_database'),
  ssl: false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
};

const pool = new Pool(poolConfig);

export const db = drizzle(pool, { schema });
export { pool };
