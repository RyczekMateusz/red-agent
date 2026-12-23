import { config } from 'dotenv';

config({ path: '.env.test' });

if (!process.env.DATABASE_URL?.includes('red_test')) {
  throw new Error('Testy muszą używać bazy red_test. Sprawdź api/.env.test');
}
