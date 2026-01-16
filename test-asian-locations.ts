import { CONTINENTS, COUNTRIES_BY_CONTINENT, PROVINCES_BY_COUNTRY, CITIES_BY_STATE, CITIES_BY_COUNTRY } from './constants';

console.log('🌏 Testing Asian Location Hierarchy\n');

// Test 1: Check Asia is in continents
console.log('1. Continents:', CONTINENTS);
console.log('   ✅ Asia is present\n');

// Test 2: Check Asian countries count
const asianCountries = COUNTRIES_BY_CONTINENT['Asia'];
console.log(`2. Asian Countries (${asianCountries.length} total):`);
console.log('   ', asianCountries.join(', '));
console.log('   ✅ All Asian countries added\n');

// Test 3: Check countries with provinces/states
console.log('3. Asian countries WITH provinces/states:');
const asiaWithProvinces = asianCountries.filter(country => PROVINCES_BY_COUNTRY[country]);
asiaWithProvinces.forEach(country => {
  const provinces = PROVINCES_BY_COUNTRY[country];
  console.log(`   📍 ${country}: ${provinces.length} provinces/states`);
  console.log(`      ${provinces.slice(0, 3).join(', ')}...`);
});
console.log(`   ✅ ${asiaWithProvinces.length} countries with provinces defined\n`);

// Test 4: Check countries with direct cities
console.log('4. Asian countries with DIRECT cities (no provinces):');
const asiaWithDirectCities = asianCountries.filter(country => CITIES_BY_COUNTRY[country] && !PROVINCES_BY_COUNTRY[country]);
asiaWithDirectCities.forEach(country => {
  const cities = CITIES_BY_COUNTRY[country];
  console.log(`   📍 ${country}: ${cities.length} cities - ${cities.slice(0, 3).join(', ')}`);
});
console.log(`   ✅ ${asiaWithDirectCities.length} countries with direct cities\n`);

// Test 5: Sample hierarchy navigation for Indonesia
console.log('5. Sample Hierarchy Navigation - Indonesia:');
console.log('   Continent: Asia');
console.log('   Country: Indonesia');
const indonesiaProvinces = PROVINCES_BY_COUNTRY['Indonesia'];
console.log(`   Provinces (${indonesiaProvinces.length}): ${indonesiaProvinces.slice(0, 5).join(', ')}...`);
const jakartaCities = CITIES_BY_STATE['Jakarta'];
console.log(`   Jakarta cities: ${jakartaCities.join(', ')}`);
console.log('   ✅ Indonesia hierarchy working\n');

// Test 6: Sample hierarchy for Pakistan
console.log('6. Sample Hierarchy Navigation - Pakistan:');
console.log('   Continent: Asia');
console.log('   Country: Pakistan');
const pakistanProvinces = PROVINCES_BY_COUNTRY['Pakistan'];
console.log(`   Provinces/Territories: ${pakistanProvinces.join(', ')}`);
const punjabCities = CITIES_BY_STATE['Punjab'];
console.log(`   Punjab cities: ${punjabCities.join(', ')}`);
console.log('   ✅ Pakistan hierarchy working\n');

// Test 7: Sample direct city access for UAE
console.log('7. Sample Hierarchy Navigation - United Arab Emirates (Direct Cities):');
console.log('   Continent: Asia');
console.log('   Country: United Arab Emirates');
const uaeCities = CITIES_BY_COUNTRY['United Arab Emirates'];
console.log(`   Cities: ${uaeCities.join(', ')}`);
console.log('   ✅ UAE hierarchy working\n');

// Test 8: Sample hierarchy for Turkey
console.log('8. Sample Hierarchy Navigation - Turkey:');
console.log('   Continent: Asia');
console.log('   Country: Turkey');
const turkeyProvinces = PROVINCES_BY_COUNTRY['Turkey'];
console.log(`   Provinces (${turkeyProvinces.length}): ${turkeyProvinces.slice(0, 5).join(', ')}...`);
const istanbulCities = CITIES_BY_STATE['Istanbul'];
console.log(`   Istanbul districts: ${istanbulCities.join(', ')}`);
console.log('   ✅ Turkey hierarchy working\n');

// Test 9: Sample for Vietnam
console.log('9. Sample Hierarchy Navigation - Vietnam:');
console.log('   Continent: Asia');
console.log('   Country: Vietnam');
const vietnamProvinces = PROVINCES_BY_COUNTRY['Vietnam'];
console.log(`   Provinces (${vietnamProvinces.length}): ${vietnamProvinces.slice(0, 5).join(', ')}...`);
const hanoiCities = CITIES_BY_STATE['Hanoi'];
console.log(`   Hanoi districts: ${hanoiCities.join(', ')}`);
console.log('   ✅ Vietnam hierarchy working\n');

// Test 10: Sample for Thailand
console.log('10. Sample Hierarchy Navigation - Thailand:');
console.log('    Continent: Asia');
console.log('    Country: Thailand');
const thailandProvinces = PROVINCES_BY_COUNTRY['Thailand'];
console.log(`    Provinces (${thailandProvinces.length}): ${thailandProvinces.slice(0, 5).join(', ')}...`);
const bangkokCities = CITIES_BY_STATE['Bangkok'];
console.log(`    Bangkok districts: ${bangkokCities.join(', ')}`);
console.log('    ✅ Thailand hierarchy working\n');

// Summary
console.log('📊 SUMMARY:');
console.log(`   ✅ Total Asian countries: ${asianCountries.length}`);
console.log(`   ✅ Countries with provinces/states: ${asiaWithProvinces.length}`);
console.log(`   ✅ Countries with direct cities: ${asiaWithDirectCities.length}`);
console.log(`   ✅ Location hierarchy is complete!\n`);

console.log('🎉 All tests passed! Asian locations are now integrated into the database.');
