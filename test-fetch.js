import 'dotenv/config';

const url = 'https://twilight-garden.adiroyboy2.workers.dev/functions/v1/health-check';
const anonKey = process.env.VITE_SUPABASE_ANON_KEY;

async function test() {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${anonKey}`,
        'Content-Type': 'application/json'
      }
    });
    console.log(res.status, res.statusText);
    const text = await res.text();
    console.log(text);
  } catch (err) {
    console.error('Fetch error:', err);
  }
}

test();
