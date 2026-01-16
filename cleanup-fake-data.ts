import pool from './server/src/db/index.js';

async function cleanupFakeBusinesses() {
  console.log('🧹 Cleaning up fake/simulated businesses...\n');
  
  const client = await pool.connect();
  
  try {
    // Delete businesses with fake names (from old data simulator)
    const fakeNamePatterns = [
      'Apex', 'Vanguard', 'Global', 'Lumina', 'Peak', 'Oceanic', 'Summit', 'Zenith', 'Veritas'
    ];
    
    const conditions = fakeNamePatterns.map((_, i) => `name LIKE $${i + 1}`).join(' OR ');
    const values = fakeNamePatterns.map(pattern => `${pattern}%`);
    
    const result = await client.query(
      `DELETE FROM businesses WHERE ${conditions} RETURNING id, name`,
      values
    );
    
    console.log(`✅ Deleted ${result.rows.length} fake businesses`);
    
    // Also delete businesses with NULL country (old data before migration)
    const oldData = await client.query(
      `DELETE FROM businesses WHERE country IS NULL RETURNING id, name`
    );
    
    console.log(`✅ Deleted ${oldData.rows.length} businesses without country data`);
    
    console.log('\n📊 Summary:');
    console.log(`   Total cleaned: ${result.rows.length + oldData.rows.length} businesses`);
    
    // Show remaining businesses
    const remaining = await client.query('SELECT COUNT(*) FROM businesses');
    console.log(`   Remaining in database: ${remaining.rows[0].count} businesses`);
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    client.release();
    process.exit(0);
  }
}

cleanupFakeBusinesses();
