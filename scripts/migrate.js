import { Pool } from 'pg';
import fs from 'fs';
import path from 'path';
import 'dotenv/config';


async function runMigration() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    const sql = fs.readFileSync(
      path.join(__dirname, '../drizzle/0001_add_post_fields.sql'),
      'utf8'
    );
    
    console.log('Running migration...');
    await pool.query(sql);
    console.log('Migration completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

runMigration().catch(console.error);

