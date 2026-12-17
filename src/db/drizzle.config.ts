import type { Config } from 'drizzle-kit';
import * as dotenv from 'dotenv';
dotenv.config();

export default {
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    host: process.env.SQL_HOST || '/app/cloudsql/skilled-answer-q4cnq:asia-south1:ai-studio-bd319311',
    user: process.env.SQL_USER || 'ai_studio_app_user',
    password: process.env.SQL_PASSWORD || 'P^FhgAdzE5QWsJ$~',
    database: process.env.SQL_DB_NAME || 'cloud_sql_development_database',
    ssl: false,
  },
} satisfies Config;
