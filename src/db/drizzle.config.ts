import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

dotenv.config();

const databaseUrl = process.env.DATABASE_URL ? new URL(process.env.DATABASE_URL) : null;
const sqlHost = databaseUrl?.hostname || process.env.SQL_HOST;
const sqlDbName = databaseUrl?.pathname.slice(1) || process.env.SQL_DB_NAME;
const user = databaseUrl ? decodeURIComponent(databaseUrl.username) : process.env.SQL_ADMIN_USER;
const password = databaseUrl ? decodeURIComponent(databaseUrl.password) : process.env.SQL_ADMIN_PASSWORD;
const port = databaseUrl ? Number(databaseUrl.port || 5432) : undefined;

if (!sqlHost) {
  throw new Error('SQL_HOST must be set in environment variables.');
}
if (!sqlDbName) {
  throw new Error('SQL_DB_NAME must be set in environment variables.');
}
if (!user) {
  throw new Error('SQL_ADMIN_USER must be set in environment variables.');
}
if (!password) {
  throw new Error('SQL_ADMIN_PASSWORD must be set in environment variables.');
}

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  schemaFilter: ['public'],
  dbCredentials: {
    host: sqlHost,
    ...(port ? { port } : {}),
    user: user,
    password: password,
    database: sqlDbName,
    ssl: false,
  },
  verbose: true,
});
