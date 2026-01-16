import IntelligentEnrichment from './server/src/services/intelligentEnrichment.js';

async function enrichExistingBusinesses() {
  console.log('🚀 Manual Business Enrichment Script');
  console.log('');
  console.log('This will:');
  console.log('  ✓ Validate if businesses exist');
  console.log('  ✓ Correct wrong names and addresses');
  console.log('  ✓ Populate country/state/city');
  console.log('  ✓ Add contact info (website/phone/email/LinkedIn)');
  console.log('');
  
  // Process 20 businesses
  await IntelligentEnrichment.enrichAllBusinesses(20);
  
  console.log('\n✅ Enrichment complete!');
  process.exit(0);
}

enrichExistingBusinesses();
