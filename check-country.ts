import pool from './server/src/db/index.js';

const client = await pool.connect();

try {
  const res = await client.query(`
    SELECT id, name, address, country, state, city, website, phone, email 
    FROM businesses 
    LIMIT 15
  `);
  
  console.log('\n=== BUSINESSES IN DATABASE ===\n');
  console.log(JSON.stringify(res.rows, null, 2));
  
  console.log('\n=== SUMMARY ===');
  console.log(`Total businesses checked: ${res.rows.length}`);
  console.log(`Businesses with country: ${res.rows.filter((r: any) => r.country).length}`);
  console.log(`Businesses with city: ${res.rows.filter((r: any) => r.city).length}`);
  console.log(`Businesses with state: ${res.rows.filter((r: any) => r.state).length}`);
  
} catch (error) {
  console.error('Error:', error);
} finally {
  client.release();
  process.exit(0);
}
