import { config } from 'dotenv';

config({ path: '.env.test' });

if (!process.env.DATABASE_URL?.includes('red_test')) {
  throw new Error('Tests must use the red_test database. Check api/.env.test');
}
