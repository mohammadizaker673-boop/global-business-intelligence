
export const CONTINENTS = [
  'Africa', 'Asia', 'Europe', 'North America', 'Oceania', 'South America'
];

export const COUNTRIES_BY_CONTINENT: Record<string, string[]> = {
  'Europe': [
    'Albania', 'Andorra', 'Armenia', 'Austria', 'Azerbaijan',
    'Belarus', 'Belgium', 'Bosnia and Herzegovina', 'Bulgaria',
    'Croatia', 'Cyprus', 'Czechia',
    'Denmark',
    'Estonia',
    'Finland', 'France',
    'Georgia', 'Germany', 'Greece',
    'Hungary',
    'Iceland', 'Ireland', 'Italy',
    'Kazakhstan', 'Kosovo',
    'Latvia', 'Liechtenstein', 'Lithuania', 'Luxembourg',
    'Malta', 'Moldova', 'Monaco', 'Montenegro',
    'Netherlands', 'North Macedonia', 'Norway',
    'Poland', 'Portugal',
    'Romania', 'Russia',
    'San Marino', 'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'Switzerland',
    'Turkey',
    'Ukraine', 'United Kingdom',
    'Vatican City'
  ],
  'North America': ['USA', 'Canada', 'Mexico'],
  'Asia': [
    'Afghanistan', 'Armenia', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Bhutan', 'Brunei',
    'Cambodia', 'China', 'Cyprus', 'Georgia', 'India', 'Indonesia', 'Iran', 'Iraq', 'Israel',
    'Japan', 'Jordan', 'Kazakhstan', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Lebanon',
    'Malaysia', 'Maldives', 'Mongolia', 'Myanmar', 'Nepal', 'North Korea', 'Oman',
    'Pakistan', 'Palestine', 'Philippines', 'Qatar', 'Russia', 'Saudi Arabia',
    'Singapore', 'South Korea', 'Sri Lanka', 'Syria', 'Taiwan', 'Tajikistan',
    'Thailand', 'Timor-Leste', 'Turkey', 'Turkmenistan', 'United Arab Emirates',
    'Uzbekistan', 'Vietnam', 'Yemen'
  ],
  'Oceania': ['Australia', 'New Zealand'],
  'South America': ['Brazil', 'Argentina', 'Chile'],
  'Africa': [
    'Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi',
    'Cabo Verde', 'Cameroon', 'Central African Republic', 'Chad', 'Comoros', 
    'Congo (Republic of the)', 'Congo (Democratic Republic of the)', 'Côte d\'Ivoire',
    'Djibouti', 'Egypt', 'Equatorial Guinea', 'Eritrea', 'Eswatini', 'Ethiopia',
    'Gabon', 'Gambia', 'Ghana', 'Guinea', 'Guinea-Bissau',
    'Kenya', 'Lesotho', 'Liberia', 'Libya', 'Madagascar', 'Malawi', 'Mali', 
    'Mauritania', 'Mauritius', 'Morocco', 'Mozambique',
    'Namibia', 'Niger', 'Nigeria',
    'Rwanda', 'Sao Tome and Principe', 'Senegal', 'Seychelles', 'Sierra Leone', 
    'Somalia', 'South Africa', 'South Sudan', 'Sudan',
    'Tanzania', 'Togo', 'Tunisia', 'Uganda', 'Zambia', 'Zimbabwe'
  ]
};

// Provinces/States by Country (Admin Level 1)
export const PROVINCES_BY_COUNTRY: Record<string, string[]> = {
  // USA
  'USA': [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
    'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
    'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
    'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
    'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
    'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma',
    'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
    'West Virginia', 'Wisconsin', 'Wyoming', 'District of Columbia'
  ],
  
  // Canada (13 provinces/territories)
  'Canada': [
    'Ontario', 'Quebec', 'British Columbia', 'Alberta', 'Manitoba', 'Saskatchewan',
    'Nova Scotia', 'New Brunswick', 'Newfoundland and Labrador', 'Prince Edward Island',
    'Northwest Territories', 'Yukon', 'Nunavut'
  ],
  
  // Mexico (32 states)
  'Mexico': [
    'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas',
    'Chihuahua', 'Coahuila', 'Colima', 'Durango', 'Guanajuato', 'Guerrero', 'Hidalgo',
    'Jalisco', 'Mexico City', 'México', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León',
    'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa',
    'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'
  ],
  
  // India (28 states + 8 union territories)
  'India': [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
    'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
    'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
    'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands',
    'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir',
    'Ladakh', 'Lakshadweep', 'Puducherry'
  ],
  
  // Australia (8 states/territories)
  'Australia': [
    'New South Wales', 'Victoria', 'Queensland', 'Western Australia', 'South Australia',
    'Tasmania', 'Australian Capital Territory', 'Northern Territory'
  ],
  
  // Germany (16 states)
  'Germany': [
    'Baden-Württemberg', 'Bavaria', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg',
    'Hesse', 'Lower Saxony', 'Mecklenburg-Vorpommern', 'North Rhine-Westphalia',
    'Rhineland-Palatinate', 'Saarland', 'Saxony', 'Saxony-Anhalt', 'Schleswig-Holstein', 'Thuringia'
  ],
  
  // United Kingdom (4 countries + Crown Dependencies + Overseas Territories)
  'United Kingdom': [
    'England', 'Scotland', 'Wales', 'Northern Ireland', 'Isle of Man', 'Bermuda', 'Gibraltar', 'Falkland Islands', 'Saint Helena'
  ],
  
  // China (34 provinces/autonomous regions/municipalities)
  'China': [
    'Anhui', 'Beijing', 'Chongqing', 'Fujian', 'Gansu', 'Guangdong', 'Guangxi', 'Guizhou',
    'Hainan', 'Hebei', 'Heilongjiang', 'Henan', 'Hong Kong', 'Hubei', 'Hunan', 'Inner Mongolia',
    'Jiangsu', 'Jiangxi', 'Jilin', 'Liaoning', 'Macau', 'Ningxia', 'Qinghai', 'Shaanxi',
    'Shandong', 'Shanghai', 'Shanxi', 'Sichuan', 'Tianjin', 'Tibet', 'Xinjiang', 'Yunnan', 'Zhejiang'
  ],
  
  // Japan (47 prefectures - showing major ones)
  'Japan': [
    'Hokkaido', 'Aomori', 'Iwate', 'Miyagi', 'Akita', 'Yamagata', 'Fukushima', 'Ibaraki',
    'Tochigi', 'Gunma', 'Saitama', 'Chiba', 'Tokyo', 'Kanagawa', 'Niigata', 'Toyama',
    'Ishikawa', 'Fukui', 'Yamanashi', 'Nagano', 'Gifu', 'Shizuoka', 'Aichi', 'Mie',
    'Shiga', 'Kyoto', 'Osaka', 'Hyogo', 'Nara', 'Wakayama', 'Tottori', 'Shimane',
    'Okayama', 'Hiroshima', 'Yamaguchi', 'Tokushima', 'Kagawa', 'Ehime', 'Kochi',
    'Fukuoka', 'Saga', 'Nagasaki', 'Kumamoto', 'Oita', 'Miyazaki', 'Kagoshima', 'Okinawa'
  ],
  
  // Brazil (27 states)
  'Brazil': [
    'Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Distrito Federal', 'Espírito Santo',
    'Goiás', 'Maranhão', 'Mato Grosso', 'Mato Grosso do Sul', 'Minas Gerais', 'Pará', 'Paraíba',
    'Paraná', 'Pernambuco', 'Piauí', 'Rio de Janeiro', 'Rio Grande do Norte', 'Rio Grande do Sul',
    'Rondônia', 'Roraima', 'Santa Catarina', 'São Paulo', 'Sergipe', 'Tocantins'
  ],
  
  // France (18 regions)
  'France': [
    'Auvergne-Rhône-Alpes', 'Bourgogne-Franche-Comté', 'Brittany', 'Centre-Val de Loire',
    'Corsica', 'Grand Est', 'Hauts-de-France', 'Île-de-France', 'Normandy', 'Nouvelle-Aquitaine',
    'Occitanie', 'Pays de la Loire', 'Provence-Alpes-Côte d\'Azur'
  ],
  
  // Italy (20 regions)
  'Italy': [
    'Abruzzo', 'Aosta Valley', 'Apulia', 'Basilicata', 'Calabria', 'Campania', 'Emilia-Romagna',
    'Friuli-Venezia Giulia', 'Lazio', 'Liguria', 'Lombardy', 'Marche', 'Molise', 'Piedmont',
    'Sardinia', 'Sicily', 'Trentino-South Tyrol', 'Tuscany', 'Umbria', 'Veneto'
  ],
  
  // Spain (17 autonomous communities)
  'Spain': [
    'Andalusia', 'Aragon', 'Asturias', 'Balearic Islands', 'Basque Country', 'Canary Islands',
    'Cantabria', 'Castile and León', 'Castile-La Mancha', 'Catalonia', 'Extremadura', 'Galicia',
    'La Rioja', 'Madrid', 'Murcia', 'Navarre', 'Valencian Community'
  ],
  
  // South Africa (9 provinces)
  'South Africa': [
    'Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo',
    'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape'
  ],
  
  // Nigeria (36 states + FCT)
  'Nigeria': [
    'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
    'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo',
    'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos',
    'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers',
    'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'Federal Capital Territory'
  ],
  
  // Kenya (47 counties - major ones)
  'Kenya': [
    'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Kiambu', 'Machakos',
    'Meru', 'Kakamega', 'Nyeri', 'Uasin Gishu', 'Kilifi', 'Kajiado', 'Bungoma'
  ],
  
  // Egypt (27 governorates - major ones)
  'Egypt': [
    'Cairo', 'Alexandria', 'Giza', 'Qalyubia', 'Port Said', 'Suez', 'Luxor',
    'Aswan', 'Asyut', 'Beheira', 'Beni Suef', 'Dakahlia', 'Damietta', 'Faiyum',
    'Gharbia', 'Ismailia', 'Kafr El Sheikh', 'Matrouh', 'Minya', 'Monufia',
    'New Valley', 'North Sinai', 'Qena', 'Red Sea', 'Sharqia', 'Sohag', 'South Sinai'
  ],
  
  // Morocco (12 regions)
  'Morocco': [
    'Tanger-Tetouan-Al Hoceima', 'Oriental', 'Fès-Meknès', 'Rabat-Salé-Kénitra',
    'Béni Mellal-Khénifra', 'Casablanca-Settat', 'Marrakesh-Safi', 'Drâa-Tafilalet',
    'Souss-Massa', 'Guelmim-Oued Noun', 'Laâyoune-Sakia El Hamra', 'Dakhla-Oued Ed-Dahab'
  ],
  
  // Ethiopia (11 regions)
  'Ethiopia': [
    'Addis Ababa', 'Afar', 'Amhara', 'Benishangul-Gumuz', 'Dire Dawa', 'Gambela',
    'Harari', 'Oromia', 'Sidama', 'Somali', 'Southern Nations, Nationalities, and Peoples\' Region', 'Tigray'
  ],
  
  // Ghana (16 regions)
  'Ghana': [
    'Ahafo', 'Ashanti', 'Bono', 'Bono East', 'Central', 'Eastern', 'Greater Accra',
    'North East', 'Northern', 'Oti', 'Savannah', 'Upper East', 'Upper West', 'Volta',
    'Western', 'Western North'
  ],
  
  // Tanzania (31 regions - major ones)
  'Tanzania': [
    'Dar es Salaam', 'Dodoma', 'Arusha', 'Kilimanjaro', 'Mwanza', 'Mbeya', 'Morogoro',
    'Tanga', 'Zanzibar', 'Pemba', 'Kagera', 'Kigoma', 'Manyara', 'Pwani', 'Rukwa', 'Ruvuma'
  ],
  
  // Algeria (58 provinces - major ones)
  'Algeria': [
    'Algiers', 'Oran', 'Constantine', 'Annaba', 'Blida', 'Batna', 'Djelfa', 'Sétif',
    'Sidi Bel Abbès', 'Biskra', 'Tébessa', 'Tlemcen', 'Béchar', 'Tiaret', 'Bordj Bou Arréridj'
  ],
  
  // Uganda (134 districts - major regions)
  'Uganda': [
    'Central Region', 'Eastern Region', 'Northern Region', 'Western Region', 'Kampala'
  ],
  
  // Angola (18 provinces)
  'Angola': [
    'Bengo', 'Benguela', 'Bié', 'Cabinda', 'Cuando Cubango', 'Cuanza Norte', 'Cuanza Sul',
    'Cunene', 'Huambo', 'Huíla', 'Luanda', 'Lunda Norte', 'Lunda Sul', 'Malanje', 'Moxico',
    'Namibe', 'Uíge', 'Zaire'
  ],
  
  // Indonesia (34 provinces)
  'Indonesia': [
    'Aceh', 'Bali', 'Banten', 'Bengkulu', 'Central Java', 'Central Kalimantan', 'Central Sulawesi',
    'East Java', 'East Kalimantan', 'East Nusa Tenggara', 'Gorontalo', 'Jakarta', 'Jambi',
    'Lampung', 'Maluku', 'North Kalimantan', 'North Maluku', 'North Sulawesi', 'North Sumatra',
    'Papua', 'Riau', 'Riau Islands', 'South Kalimantan', 'South Sulawesi', 'South Sumatra',
    'Southeast Sulawesi', 'West Java', 'West Kalimantan', 'West Nusa Tenggara', 'West Papua',
    'West Sulawesi', 'West Sumatra', 'Yogyakarta', 'Bangka Belitung'
  ],
  
  // Pakistan (4 provinces + territories)
  'Pakistan': [
    'Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan', 'Islamabad Capital Territory',
    'Gilgit-Baltistan', 'Azad Jammu and Kashmir'
  ],
  
  // Turkey (81 provinces - major ones)
  'Turkey': [
    'Istanbul', 'Ankara', 'Izmir', 'Bursa', 'Adana', 'Gaziantep', 'Konya', 'Antalya',
    'Kayseri', 'Mersin', 'Diyarbakir', 'Sanliurfa', 'Eskisehir', 'Samsun', 'Denizli',
    'Sakarya', 'Kocaeli', 'Malatya', 'Trabzon', 'Van', 'Hatay'
  ],
  
  // Saudi Arabia (13 regions)
  'Saudi Arabia': [
    'Riyadh', 'Makkah', 'Madinah', 'Eastern Province', 'Asir', 'Tabuk', 'Qassim',
    'Ha\'il', 'Jizan', 'Najran', 'Al Bahah', 'Northern Borders', 'Al Jawf'
  ],
  
  // Iran (31 provinces - major ones)
  'Iran': [
    'Tehran', 'Isfahan', 'Fars', 'Razavi Khorasan', 'Khuzestan', 'East Azerbaijan', 'West Azerbaijan',
    'Kerman', 'Mazandaran', 'Gilan', 'Alborz', 'Hormozgan', 'Sistan and Baluchestan', 'Bushehr',
    'Yazd', 'Qom', 'Golestan', 'Kurdistan', 'Markazi', 'Lorestan'
  ],
  
  // Thailand (77 provinces - major ones)
  'Thailand': [
    'Bangkok', 'Nonthaburi', 'Pathum Thani', 'Samut Prakan', 'Chiang Mai', 'Chiang Rai',
    'Chon Buri', 'Rayong', 'Phuket', 'Nakhon Ratchasima', 'Khon Kaen', 'Udon Thani',
    'Surat Thani', 'Songkhla', 'Nakhon Si Thammarat', 'Ayutthaya'
  ],
  
  // Malaysia (13 states + 3 federal territories)
  'Malaysia': [
    'Johor', 'Kedah', 'Kelantan', 'Malacca', 'Negeri Sembilan', 'Pahang', 'Penang',
    'Perak', 'Perlis', 'Sabah', 'Sarawak', 'Selangor', 'Terengganu',
    'Kuala Lumpur', 'Labuan', 'Putrajaya'
  ],
  
  // Vietnam (63 provinces - major ones)
  'Vietnam': [
    'Hanoi', 'Ho Chi Minh City', 'Da Nang', 'Hai Phong', 'Can Tho', 'Bien Hoa', 'Binh Duong',
    'Dong Nai', 'Khanh Hoa', 'Lam Dong', 'Quang Nam', 'Ba Ria-Vung Tau', 'Thua Thien-Hue',
    'Nghe An', 'Thanh Hoa', 'Hai Duong', 'Bac Ninh', 'Long An'
  ],
  
  // Philippines (17 regions)
  'Philippines': [
    'National Capital Region', 'Cordillera Administrative Region', 'Ilocos Region', 'Cagayan Valley',
    'Central Luzon', 'Calabarzon', 'Mimaropa', 'Bicol Region', 'Western Visayas', 'Central Visayas',
    'Eastern Visayas', 'Zamboanga Peninsula', 'Northern Mindanao', 'Davao Region', 'Soccsksargen',
    'Caraga', 'Bangsamoro'
  ],
  
  // Bangladesh (8 divisions)
  'Bangladesh': [
    'Dhaka', 'Chittagong', 'Rajshahi', 'Khulna', 'Barisal', 'Sylhet', 'Rangpur', 'Mymensingh'
  ],
  
  // South Korea (17 provinces & cities)
  'South Korea': [
    'Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon', 'Gwangju', 'Ulsan', 'Sejong',
    'Gyeonggi', 'Gangwon', 'North Chungcheong', 'South Chungcheong', 'North Jeolla',
    'South Jeolla', 'North Gyeongsang', 'South Gyeongsang', 'Jeju'
  ],
  
  // Iraq (19 governorates - major ones)
  'Iraq': [
    'Baghdad', 'Basra', 'Nineveh', 'Erbil', 'Sulaymaniyah', 'Dohuk', 'Anbar', 'Diyala',
    'Kirkuk', 'Najaf', 'Karbala', 'Babil', 'Wasit', 'Saladin', 'Maysan'
  ],
  
  // Afghanistan (34 provinces - major ones)
  'Afghanistan': [
    'Kabul', 'Herat', 'Kandahar', 'Balkh', 'Nangarhar', 'Helmand', 'Ghazni', 'Kunduz',
    'Baghlan', 'Paktia', 'Paktika', 'Parwan', 'Laghman', 'Badghis', 'Farah'
  ],
  
  // Kazakhstan (17 regions)
  'Kazakhstan': [
    'Almaty', 'Astana', 'Shymkent', 'Akmola', 'Aktobe', 'Almaty Region', 'Atyrau',
    'East Kazakhstan', 'Jambyl', 'Karaganda', 'Kostanay', 'Kyzylorda', 'Mangystau',
    'North Kazakhstan', 'Pavlodar', 'Turkestan', 'West Kazakhstan'
  ],
  
  // Uzbekistan (12 regions + 1 republic)
  'Uzbekistan': [
    'Tashkent', 'Andijan', 'Bukhara', 'Fergana', 'Jizzakh', 'Namangan', 'Navoiy',
    'Qashqadaryo', 'Samarkand', 'Sirdaryo', 'Surxondaryo', 'Xorazm', 'Karakalpakstan'
  ],
  
  // Myanmar (14 states and regions - major ones)
  'Myanmar': [
    'Yangon', 'Mandalay', 'Naypyidaw', 'Bago', 'Magway', 'Sagaing', 'Ayeyarwady', 'Mon',
    'Shan', 'Kachin', 'Kayah', 'Kayin', 'Chin', 'Rakhine'
  ]
};

// Cities by US State (keeping backward compatibility)
export const US_STATES = PROVINCES_BY_COUNTRY['USA'];

export const CITIES_BY_STATE: Record<string, string[]> = {
  'Alabama': ['Birmingham', 'Montgomery', 'Mobile', 'Huntsville'],
  'Alaska': ['Anchorage', 'Juneau', 'Fairbanks'],
  'Arizona': ['Phoenix', 'Tucson', 'Mesa', 'Chandler'],
  'Arkansas': ['Little Rock', 'Fort Smith', 'Fayetteville'],
  'California': ['Los Angeles', 'San Francisco', 'San Diego', 'San Jose', 'Sacramento'],
  'Colorado': ['Denver', 'Colorado Springs', 'Aurora'],
  'Connecticut': ['Hartford', 'Bridgeport', 'New Haven'],
  'Delaware': ['Wilmington', 'Dover', 'Newark'],
  'Florida': ['Miami', 'Tampa', 'Orlando', 'Jacksonville'],
  'Georgia': ['Atlanta', 'Augusta', 'Columbus', 'Savannah'],
  'Hawaii': ['Honolulu', 'Pearl City', 'Hilo'],
  'Idaho': ['Boise', 'Meridian', 'Nampa'],
  'Illinois': ['Chicago', 'Aurora', 'Naperville', 'Springfield'],
  'Indiana': ['Indianapolis', 'Fort Wayne', 'Evansville'],
  'Iowa': ['Des Moines', 'Cedar Rapids', 'Davenport'],
  'Kansas': ['Wichita', 'Overland Park', 'Kansas City'],
  'Kentucky': ['Louisville', 'Lexington', 'Bowling Green'],
  'Louisiana': ['New Orleans', 'Baton Rouge', 'Shreveport'],
  'Maine': ['Portland', 'Lewiston', 'Bangor'],
  'Maryland': ['Baltimore', 'Columbia', 'Silver Spring'],
  'Massachusetts': ['Boston', 'Worcester', 'Springfield', 'Cambridge'],
  'Michigan': ['Detroit', 'Grand Rapids', 'Warren', 'Lansing'],
  'Minnesota': ['Minneapolis', 'St. Paul', 'Rochester'],
  'Mississippi': ['Jackson', 'Gulfport', 'Southaven'],
  'Missouri': ['Kansas City', 'St. Louis', 'Springfield'],
  'Montana': ['Billings', 'Missoula', 'Great Falls'],
  'Nebraska': ['Omaha', 'Lincoln', 'Bellevue'],
  'Nevada': ['Las Vegas', 'Henderson', 'Reno'],
  'New Hampshire': ['Manchester', 'Nashua', 'Concord'],
  'New Jersey': ['Newark', 'Jersey City', 'Paterson'],
  'New Mexico': ['Albuquerque', 'Las Cruces', 'Rio Rancho'],
  'New York': ['New York City', 'Buffalo', 'Rochester', 'Albany'],
  'North Carolina': ['Charlotte', 'Raleigh', 'Greensboro'],
  'North Dakota': ['Fargo', 'Bismarck', 'Grand Forks'],
  'Ohio': ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo'],
  'Oklahoma': ['Oklahoma City', 'Tulsa', 'Norman'],
  'Oregon': ['Portland', 'Salem', 'Eugene'],
  'Pennsylvania': ['Philadelphia', 'Pittsburgh', 'Allentown'],
  'Rhode Island': ['Providence', 'Warwick', 'Cranston'],
  'South Carolina': ['Charleston', 'Columbia', 'North Charleston'],
  'South Dakota': ['Sioux Falls', 'Rapid City', 'Aberdeen'],
  'Tennessee': ['Nashville', 'Memphis', 'Knoxville'],
  'Texas': ['Houston', 'San Antonio', 'Dallas', 'Austin', 'Fort Worth'],
  'Utah': ['Salt Lake City', 'West Valley City', 'Provo'],
  'Vermont': ['Burlington', 'South Burlington', 'Rutland'],
  'Virginia': ['Virginia Beach', 'Norfolk', 'Richmond'],
  'Washington': ['Seattle', 'Spokane', 'Tacoma', 'Vancouver'],
  'West Virginia': ['Charleston', 'Huntington', 'Morgantown'],
  'Wisconsin': ['Milwaukee', 'Madison', 'Green Bay'],
  'Wyoming': ['Cheyenne', 'Casper', 'Laramie'],
  'District of Columbia': ['Washington D.C.'],
  
  // Canada provinces
  'Ontario': ['Toronto', 'Ottawa', 'Mississauga', 'Hamilton', 'London'],
  'Quebec': ['Montreal', 'Quebec City', 'Laval', 'Gatineau'],
  'British Columbia': ['Vancouver', 'Victoria', 'Surrey', 'Burnaby'],
  'Alberta': ['Calgary', 'Edmonton', 'Red Deer', 'Lethbridge'],
  'Manitoba': ['Winnipeg', 'Brandon', 'Steinbach'],
  'Saskatchewan': ['Saskatoon', 'Regina', 'Prince Albert'],
  'Nova Scotia': ['Halifax', 'Sydney', 'Dartmouth'],
  'New Brunswick': ['Moncton', 'Saint John', 'Fredericton'],
  
  // Mexico states (major ones)
  'Jalisco': ['Guadalajara', 'Zapopan', 'Tlaquepaque'],
  'Nuevo León': ['Monterrey', 'San Pedro Garza García', 'Guadalupe'],
  'Mexico City': ['Mexico City'],
  'Guanajuato': ['León', 'Irapuato', 'Celaya'],
  'Puebla': ['Puebla', 'Tehuacán', 'Cholula'],
  
  // India states (major ones)
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane'],
  'Karnataka': ['Bangalore', 'Mysore', 'Hubli', 'Mangalore'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
  'Delhi': ['New Delhi', 'Delhi'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara'],
  
  // Australia states
  'New South Wales': ['Sydney', 'Newcastle', 'Wollongong'],
  'Victoria': ['Melbourne', 'Geelong', 'Ballarat'],
  'Queensland': ['Brisbane', 'Gold Coast', 'Cairns'],
  'Western Australia': ['Perth', 'Fremantle', 'Bunbury'],
  
  // Germany states
  'Bavaria': ['Munich', 'Nuremberg', 'Augsburg'],
  'Berlin': ['Berlin'],
  'North Rhine-Westphalia': ['Cologne', 'Düsseldorf', 'Dortmund'],
  'Hamburg': ['Hamburg'],
  
  // UK countries
  'England': [
    'Bath', 'Birmingham', 'Bradford', 'Brighton & Hove', 'Bristol', 'Cambridge', 'Canterbury', 'Carlisle',
    'Chelmsford', 'Chester', 'Chichester', 'Colchester', 'Coventry', 'Derby', 'Doncaster', 'Durham',
    'Ely', 'Exeter', 'Gloucester', 'Hereford', 'Kingston-upon-Hull', 'Lancaster', 'Leeds', 'Leicester',
    'Lichfield', 'Lincoln', 'Liverpool', 'London', 'Manchester', 'Milton Keynes', 'Newcastle-upon-Tyne',
    'Norwich', 'Nottingham', 'Oxford', 'Peterborough', 'Plymouth', 'Portsmouth', 'Preston', 'Ripon',
    'Salford', 'Salisbury', 'Sheffield', 'Southampton', 'Southend-on-Sea', 'St Albans', 'Stoke on Trent',
    'Sunderland', 'Truro', 'Wakefield', 'Wells', 'Westminster', 'Winchester', 'Wolverhampton', 'Worcester', 'York'
  ],
  'Scotland': ['Aberdeen', 'Dundee', 'Dunfermline', 'Edinburgh', 'Glasgow', 'Inverness', 'Perth', 'Stirling'],
  'Wales': ['Bangor', 'Cardiff', 'Newport', 'St Asaph', 'St Davids', 'Swansea', 'Wrexham'],
  'Northern Ireland': ['Armagh', 'Bangor', 'Belfast', 'Lisburn', 'Londonderry', 'Newry'],
  
  // UK Crown Dependencies
  'Isle of Man': ['Douglas'],
  
  // UK Overseas Territories
  'Bermuda': ['Hamilton'],
  'Gibraltar': ['City of Gibraltar'],
  'Falkland Islands': ['Stanley'],
  'Saint Helena': ['Jamestown'],
  
  // South Africa provinces
  'Eastern Cape': ['Port Elizabeth', 'East London', 'Mthatha', 'Grahamstown'],
  'Free State': ['Bloemfontein', 'Welkom', 'Kroonstad', 'Bethlehem'],
  'Gauteng': ['Johannesburg', 'Pretoria', 'Soweto', 'Ekurhuleni', 'Centurion'],
  'KwaZulu-Natal': ['Durban', 'Pietermaritzburg', 'Newcastle', 'Richards Bay'],
  'Limpopo': ['Polokwane', 'Tzaneen', 'Musina', 'Thohoyandou'],
  'Mpumalanga': ['Nelspruit', 'Witbank', 'Middelburg', 'Secunda'],
  'Northern Cape': ['Kimberley', 'Upington', 'Springbok'],
  'North West': ['Rustenburg', 'Mahikeng', 'Klerksdorp', 'Potchefstroom'],
  'Western Cape': ['Cape Town', 'Stellenbosch', 'George', 'Paarl'],
  
  // Nigeria states
  'Lagos': ['Lagos', 'Ikeja', 'Epe', 'Ikorodu', 'Badagry'],
  'Kano': ['Kano', 'Bichi', 'Gaya', 'Karaye'],
  'Kaduna': ['Kaduna', 'Zaria', 'Kafanchan', 'Kachia'],
  'Rivers': ['Port Harcourt', 'Bonny', 'Okrika', 'Eleme'],
  'Oyo': ['Ibadan', 'Oyo', 'Ogbomosho', 'Iseyin'],
  'Ogun': ['Abeokuta', 'Ijebu Ode', 'Sagamu', 'Ilaro'],
  'Anambra': ['Awka', 'Onitsha', 'Nnewi', 'Ekwulobia'],
  'Edo': ['Benin City', 'Auchi', 'Ekpoma', 'Uromi'],
  'Delta': ['Asaba', 'Warri', 'Sapele', 'Ughelli'],
  'Enugu': ['Enugu', 'Nsukka', 'Agbani', 'Oji River'],
  'Federal Capital Territory': ['Abuja', 'Gwagwalada', 'Kuje', 'Abaji'],
  
  // Kenya counties
  'Nairobi': ['Nairobi', 'Westlands', 'Kasarani', 'Embakasi'],
  'Mombasa': ['Mombasa', 'Likoni', 'Changamwe', 'Kisauni'],
  'Kisumu': ['Kisumu', 'Ahero', 'Maseno'],
  'Nakuru': ['Nakuru', 'Naivasha', 'Gilgil', 'Molo'],
  'Kiambu': ['Thika', 'Kiambu', 'Kikuyu', 'Limuru'],
  
  // Egypt governorates
  'Cairo': ['Cairo', 'Heliopolis', 'Nasr City', 'Maadi'],
  'Alexandria': ['Alexandria', 'Montaza', 'Borg El Arab'],
  'Giza': ['Giza', '6th of October City', 'Sheikh Zayed'],
  'Qalyubia': ['Banha', 'Shibin El Qanater', 'Qalyub'],
  'Luxor': ['Luxor'],
  'Aswan': ['Aswan', 'Kom Ombo'],
  
  // Morocco regions
  'Casablanca-Settat': ['Casablanca', 'Settat', 'Berrechid', 'Mohammedia'],
  'Rabat-Salé-Kénitra': ['Rabat', 'Salé', 'Kénitra', 'Témara'],
  'Marrakesh-Safi': ['Marrakesh', 'Safi', 'Essaouira'],
  'Fès-Meknès': ['Fès', 'Meknès', 'Taza'],
  'Tanger-Tetouan-Al Hoceima': ['Tangier', 'Tetouan', 'Al Hoceima'],
  
  // Ethiopia regions
  'Addis Ababa': ['Addis Ababa'],
  'Oromia': ['Adama', 'Jimma', 'Bishoftu', 'Shashamane'],
  'Amhara': ['Bahir Dar', 'Gondar', 'Dessie', 'Debre Birhan'],
  'Tigray': ['Mekelle', 'Adigrat', 'Axum'],
  'Dire Dawa': ['Dire Dawa'],
  
  // Ghana regions
  'Greater Accra': ['Accra', 'Tema', 'Madina', 'Ashaiman'],
  'Ashanti': ['Kumasi', 'Obuasi', 'Ejisu', 'Mampong'],
  'Eastern': ['Koforidua', 'Akosombo', 'Mpraeso'],
  'Western': ['Sekondi-Takoradi', 'Tarkwa', 'Prestea'],
  'Northern': ['Tamale', 'Yendi', 'Bimbilla'],
  
  // Tanzania regions
  'Dar es Salaam': ['Dar es Salaam', 'Kinondoni', 'Ilala', 'Temeke'],
  'Dodoma': ['Dodoma'],
  'Arusha': ['Arusha', 'Moshi', 'Karatu'],
  'Kilimanjaro': ['Moshi', 'Same', 'Hai'],
  'Mwanza': ['Mwanza', 'Geita'],
  'Zanzibar': ['Zanzibar City', 'Mkokotoni'],
  
  // Algeria provinces
  'Algiers': ['Algiers', 'Bab El Oued', 'Hussein Dey'],
  'Oran': ['Oran', 'Arzew', 'Bethioua'],
  'Constantine': ['Constantine', 'El Khroub', 'Ain Smara'],
  'Annaba': ['Annaba', 'El Hadjar'],
  'Blida': ['Blida', 'Boufarik', 'Larbaa'],
  
  // Angola provinces
  'Luanda': ['Luanda', 'Viana', 'Cacuaco'],
  'Huíla': ['Lubango', 'Chibia', 'Caluquembe'],
  'Benguela': ['Benguela', 'Lobito', 'Catumbela'],
  'Huambo': ['Huambo', 'Caála', 'Longonjo'],
  
  // Indonesia provinces
  'Jakarta': ['Jakarta', 'Central Jakarta', 'North Jakarta', 'South Jakarta', 'West Jakarta'],
  'East Java': ['Surabaya', 'Malang', 'Kediri', 'Blitar'],
  'West Java': ['Bandung', 'Bekasi', 'Depok', 'Bogor', 'Cirebon'],
  'Central Java': ['Semarang', 'Solo', 'Yogyakarta', 'Magelang'],
  'Bali': ['Denpasar', 'Ubud', 'Kuta', 'Sanur'],
  'North Sumatra': ['Medan', 'Binjai', 'Pematang Siantar'],
  
  // Pakistan provinces
  'Punjab': ['Lahore', 'Faisalabad', 'Rawalpindi', 'Multan', 'Gujranwala'],
  'Sindh': ['Karachi', 'Hyderabad', 'Sukkur', 'Larkana'],
  'Khyber Pakhtunkhwa': ['Peshawar', 'Mardan', 'Abbottabad', 'Swat'],
  'Balochistan': ['Quetta', 'Gwadar', 'Turbat', 'Khuzdar'],
  'Islamabad Capital Territory': ['Islamabad'],
  
  // Turkey provinces
  'Istanbul': ['Istanbul', 'Beyoğlu', 'Kadıköy', 'Üsküdar'],
  'Ankara': ['Ankara', 'Çankaya', 'Keçiören'],
  'Izmir': ['Izmir', 'Konak', 'Karşıyaka', 'Bornova'],
  'Bursa': ['Bursa', 'Osmangazi', 'Nilüfer'],
  'Antalya': ['Antalya', 'Alanya', 'Manavgat', 'Kemer'],
  
  // Saudi Arabia regions
  'Riyadh': ['Riyadh', 'Al Kharj', 'Ad Diriyah'],
  'Makkah': ['Jeddah', 'Mecca', 'Taif', 'Rabigh'],
  'Madinah': ['Medina', 'Yanbu', 'Al-Ula'],
  'Eastern Province': ['Dammam', 'Al Khobar', 'Dhahran', 'Jubail', 'Al Hofuf'],
  
  // Iran provinces
  'Tehran': ['Tehran', 'Karaj', 'Varamin', 'Shahr-e Qods'],
  'Isfahan': ['Isfahan', 'Kashan', 'Najafabad'],
  'Fars': ['Shiraz', 'Marvdasht', 'Jahrom'],
  'Razavi Khorasan': ['Mashhad', 'Neyshabur', 'Sabzevar'],
  'Khuzestan': ['Ahvaz', 'Abadan', 'Khorramshahr', 'Dezful'],
  
  // Thailand provinces
  'Bangkok': ['Bangkok', 'Phra Nakhon', 'Bang Rak', 'Sukhumvit'],
  'Chiang Mai': ['Chiang Mai', 'Hang Dong', 'San Kamphaeng'],
  'Chon Buri': ['Pattaya', 'Si Racha', 'Chon Buri City'],
  'Phuket': ['Phuket City', 'Patong', 'Karon', 'Kata'],
  'Nakhon Ratchasima': ['Nakhon Ratchasima', 'Pak Chong'],
  
  // Malaysia states
  'Selangor': ['Shah Alam', 'Petaling Jaya', 'Subang Jaya', 'Klang'],
  'Kuala Lumpur': ['Kuala Lumpur', 'Bukit Bintang', 'KLCC'],
  'Johor': ['Johor Bahru', 'Muar', 'Batu Pahat', 'Kluang'],
  'Penang': ['George Town', 'Butterworth', 'Bayan Lepas'],
  'Sabah': ['Kota Kinabalu', 'Sandakan', 'Tawau'],
  'Sarawak': ['Kuching', 'Miri', 'Sibu', 'Bintulu'],
  
  // Vietnam provinces
  'Hanoi': ['Hanoi', 'Ba Đình', 'Hoàn Kiếm', 'Hai Bà Trưng'],
  'Ho Chi Minh City': ['Ho Chi Minh City', 'District 1', 'District 3', 'Thủ Đức'],
  'Da Nang': ['Da Nang', 'Hải Châu', 'Sơn Trà'],
  'Hai Phong': ['Hai Phong', 'Hồng Bàng', 'Lê Chân'],
  'Binh Duong': ['Thu Dau Mot', 'Thuan An', 'Di An'],
  
  // Philippines regions
  'National Capital Region': ['Manila', 'Quezon City', 'Makati', 'Taguig', 'Pasig'],
  'Central Luzon': ['Angeles', 'San Fernando', 'Malolos', 'Cabanatuan'],
  'Calabarzon': ['Calamba', 'Antipolo', 'Batangas City', 'Lipa'],
  'Central Visayas': ['Cebu City', 'Mandaue', 'Lapu-Lapu', 'Tagbilaran'],
  'Davao Region': ['Davao City', 'Tagum', 'Panabo', 'Digos'],
  
  // Bangladesh divisions
  'Dhaka': ['Dhaka', 'Narayanganj', 'Gazipur', 'Tangail'],
  'Chittagong': ['Chittagong', 'Cox\'s Bazar', 'Comilla', 'Feni'],
  'Rajshahi': ['Rajshahi', 'Bogra', 'Pabna', 'Sirajganj'],
  'Khulna': ['Khulna', 'Jessore', 'Kushtia', 'Satkhira'],
  'Sylhet': ['Sylhet', 'Moulvibazar', 'Habiganj'],
  
  // South Korea provinces
  'Seoul': ['Seoul', 'Gangnam', 'Jongno', 'Jung'],
  'Busan': ['Busan', 'Haeundae', 'Nam', 'Saha'],
  'Gyeonggi': ['Suwon', 'Seongnam', 'Goyang', 'Yongin', 'Bucheon'],
  'Incheon': ['Incheon', 'Bupyeong', 'Namdong'],
  'Daegu': ['Daegu', 'Jung', 'Suseong'],
  
  // Iraq governorates
  'Baghdad': ['Baghdad', 'Sadr City', 'Kadhimiya'],
  'Basra': ['Basra', 'Abu Al-Khaseeb', 'Al-Zubair'],
  'Nineveh': ['Mosul', 'Tel Afar', 'Sinjar'],
  'Erbil': ['Erbil', 'Makhmur', 'Koya'],
  'Sulaymaniyah': ['Sulaymaniyah', 'Halabja', 'Kalar'],
  
  // Afghanistan provinces
  'Kabul': ['Kabul', 'Paghman', 'Char Asiab'],
  'Herat': ['Herat', 'Shindand', 'Ghoryan'],
  'Kandahar': ['Kandahar', 'Spin Boldak', 'Maiwand'],
  'Balkh': ['Mazar-i-Sharif', 'Balkh', 'Dawlatabad'],
  
  // Kazakhstan regions
  'Almaty': ['Almaty', 'Talgar', 'Kapchagay'],
  'Astana': ['Astana'],
  'Shymkent': ['Shymkent'],
  'Karaganda': ['Karaganda', 'Temirtau', 'Balkhash'],
  
  // Uzbekistan regions
  'Tashkent': ['Tashkent', 'Chirchiq', 'Angren'],
  'Samarkand': ['Samarkand', 'Kattakurgan', 'Urgut'],
  'Bukhara': ['Bukhara', 'Gijduvan', 'Karakul'],
  'Fergana': ['Fergana', 'Margilan', 'Quvasoy'],
  
  // Myanmar states/regions
  'Yangon': ['Yangon', 'North Okkalapa', 'South Dagon'],
  'Mandalay': ['Mandalay', 'Pyin Oo Lwin', 'Meiktila'],
  'Naypyidaw': ['Naypyidaw'],
  'Shan': ['Taunggyi', 'Lashio', 'Kengtung']
};

export const CITIES_BY_COUNTRY: Record<string, string[]> = {
  'United Kingdom': ['London', 'Manchester', 'Birmingham', 'Edinburgh'],
  'Germany': ['Berlin', 'Munich', 'Hamburg', 'Frankfurt'],
  'Canada': ['Toronto', 'Vancouver', 'Montreal', 'Calgary'],
  'Mexico': ['Mexico City', 'Guadalajara', 'Monterrey'],
  'Japan': ['Tokyo', 'Osaka', 'Kyoto'],
  'Australia': ['Sydney', 'Melbourne', 'Brisbane'],
  'Singapore': ['Singapore'],
  
  // African countries (countries without defined provinces/states)
  'Benin': ['Cotonou', 'Porto-Novo', 'Parakou', 'Abomey-Calavi'],
  'Botswana': ['Gaborone', 'Francistown', 'Molepolole', 'Maun'],
  'Burkina Faso': ['Ouagadougou', 'Bobo-Dioulasso', 'Koudougou', 'Ouahigouya'],
  'Burundi': ['Gitega', 'Bujumbura', 'Muyinga', 'Ruyigi'],
  'Cabo Verde': ['Praia', 'Mindelo', 'Santa Maria', 'Assomada'],
  'Cameroon': ['Yaoundé', 'Douala', 'Garoua', 'Bamenda', 'Bafoussam'],
  'Central African Republic': ['Bangui', 'Bimbo', 'Berbérati', 'Carnot'],
  'Chad': ['N\'Djamena', 'Moundou', 'Sarh', 'Abéché'],
  'Comoros': ['Moroni', 'Mutsamudu', 'Fomboni', 'Domoni'],
  'Congo (Republic of the)': ['Brazzaville', 'Pointe-Noire', 'Dolisie', 'Nkayi'],
  'Congo (Democratic Republic of the)': ['Kinshasa', 'Lubumbashi', 'Mbuji-Mayi', 'Kisangani', 'Kananga', 'Likasi'],
  'Côte d\'Ivoire': ['Abidjan', 'Yamoussoukro', 'Bouaké', 'Daloa', 'San-Pédro'],
  'Djibouti': ['Djibouti City', 'Ali Sabieh', 'Tadjourah', 'Obock'],
  'Equatorial Guinea': ['Malabo', 'Bata', 'Ebebiyin', 'Aconibe'],
  'Eritrea': ['Asmara', 'Keren', 'Massawa', 'Assab'],
  'Eswatini': ['Mbabane', 'Manzini', 'Lobamba', 'Siteki'],
  'Gabon': ['Libreville', 'Port-Gentil', 'Franceville', 'Oyem'],
  'Gambia': ['Banjul', 'Serekunda', 'Brikama', 'Bakau'],
  'Guinea': ['Conakry', 'Nzérékoré', 'Kankan', 'Kindia'],
  'Guinea-Bissau': ['Bissau', 'Bafatá', 'Gabú', 'Bissorã'],
  'Lesotho': ['Maseru', 'Teyateyaneng', 'Mafeteng', 'Hlotse'],
  'Liberia': ['Monrovia', 'Gbarnga', 'Kakata', 'Bensonville'],
  'Libya': ['Tripoli', 'Benghazi', 'Misrata', 'Bayda', 'Zawiya'],
  'Madagascar': ['Antananarivo', 'Toamasina', 'Antsirabe', 'Mahajanga', 'Fianarantsoa'],
  'Malawi': ['Lilongwe', 'Blantyre', 'Mzuzu', 'Zomba'],
  'Mali': ['Bamako', 'Sikasso', 'Mopti', 'Koutiala', 'Kayes'],
  'Mauritania': ['Nouakchott', 'Nouadhibou', 'Kiffa', 'Kaédi'],
  'Mauritius': ['Port Louis', 'Beau Bassin-Rose Hill', 'Vacoas-Phoenix', 'Curepipe'],
  'Mozambique': ['Maputo', 'Matola', 'Nampula', 'Beira', 'Chimoio'],
  'Namibia': ['Windhoek', 'Walvis Bay', 'Swakopmund', 'Rundu', 'Oshakati'],
  'Niger': ['Niamey', 'Zinder', 'Maradi', 'Agadez', 'Tahoua'],
  'Rwanda': ['Kigali', 'Butare', 'Gitarama', 'Ruhengeri', 'Gisenyi'],
  'Sao Tome and Principe': ['São Tomé', 'Santo António', 'Neves'],
  'Senegal': ['Dakar', 'Touba', 'Thiès', 'Kaolack', 'Saint-Louis'],
  'Seychelles': ['Victoria', 'Anse Boileau', 'Beau Vallon', 'Cascade'],
  'Sierra Leone': ['Freetown', 'Bo', 'Kenema', 'Makeni', 'Koidu'],
  'Somalia': ['Mogadishu', 'Hargeisa', 'Bosaso', 'Kismayo', 'Merca'],
  'South Sudan': ['Juba', 'Malakal', 'Wau', 'Yei', 'Bor'],
  'Sudan': ['Khartoum', 'Omdurman', 'Khartoum North', 'Port Sudan', 'Kassala', 'El Obeid'],
  'Togo': ['Lomé', 'Sokodé', 'Kara', 'Atakpamé', 'Kpalimé'],
  'Tunisia': ['Tunis', 'Sfax', 'Sousse', 'Kairouan', 'Bizerte', 'Gabès'],
  'Zambia': ['Lusaka', 'Kitwe', 'Ndola', 'Kabwe', 'Chingola'],
  'Zimbabwe': ['Harare', 'Bulawayo', 'Chitungwiza', 'Mutare', 'Gweru'],
  
  // Asian countries (countries without defined provinces/states)
  'Armenia': ['Yerevan', 'Gyumri', 'Vanadzor', 'Vagharshapat'],
  'Azerbaijan': ['Baku', 'Ganja', 'Sumqayit', 'Mingachevir'],
  'Bahrain': ['Manama', 'Muharraq', 'Riffa', 'Hamad Town'],
  'Bhutan': ['Thimphu', 'Phuntsholing', 'Paro', 'Punakha'],
  'Brunei': ['Bandar Seri Begawan', 'Kuala Belait', 'Seria', 'Tutong'],
  'Cambodia': ['Phnom Penh', 'Siem Reap', 'Battambang', 'Sihanoukville', 'Kampong Cham'],
  'Cyprus': ['Nicosia', 'Limassol', 'Larnaca', 'Paphos', 'Famagusta'],
  'Georgia': ['Tbilisi', 'Batumi', 'Kutaisi', 'Rustavi', 'Zugdidi'],
  'Israel': ['Jerusalem', 'Tel Aviv', 'Haifa', 'Rishon LeZion', 'Petah Tikva', 'Ashdod'],
  'Jordan': ['Amman', 'Zarqa', 'Irbid', 'Aqaba', 'Madaba'],
  'Kuwait': ['Kuwait City', 'Hawalli', 'Salmiya', 'Jahra', 'Farwaniya'],
  'Kyrgyzstan': ['Bishkek', 'Osh', 'Jalal-Abad', 'Karakol', 'Tokmok'],
  'Laos': ['Vientiane', 'Luang Prabang', 'Pakse', 'Savannakhet', 'Thakhek'],
  'Lebanon': ['Beirut', 'Tripoli', 'Sidon', 'Tyre', 'Zahle', 'Jounieh'],
  'Maldives': ['Malé', 'Addu City', 'Fuvahmulah', 'Kulhudhuffushi'],
  'Mongolia': ['Ulaanbaatar', 'Erdenet', 'Darkhan', 'Choibalsan'],
  'Nepal': ['Kathmandu', 'Pokhara', 'Lalitpur', 'Biratnagar', 'Bharatpur'],
  'North Korea': ['Pyongyang', 'Hamhung', 'Chongjin', 'Nampo', 'Wonsan'],
  'Oman': ['Muscat', 'Salalah', 'Sohar', 'Nizwa', 'Sur'],
  'Palestine': ['Ramallah', 'Gaza City', 'Hebron', 'Nablus', 'Bethlehem'],
  'Qatar': ['Doha', 'Al Wakrah', 'Al Rayyan', 'Umm Salal', 'Al Khor'],
  'Russia': ['Moscow', 'Saint Petersburg', 'Novosibirsk', 'Yekaterinburg', 'Kazan', 'Nizhny Novgorod'],
  'Sri Lanka': ['Colombo', 'Kandy', 'Galle', 'Jaffna', 'Negombo', 'Trincomalee'],
  'Syria': ['Damascus', 'Aleppo', 'Homs', 'Latakia', 'Hama', 'Deir ez-Zor'],
  'Taiwan': ['Taipei', 'Kaohsiung', 'Taichung', 'Tainan', 'Hsinchu'],
  'Tajikistan': ['Dushanbe', 'Khujand', 'Kulob', 'Bokhtar', 'Istaravshan'],
  'Timor-Leste': ['Dili', 'Baucau', 'Maliana', 'Suai'],
  'Turkmenistan': ['Ashgabat', 'Turkmenabat', 'Dasoguz', 'Mary', 'Balkanabat'],
  'United Arab Emirates': ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah'],
  'Yemen': ['Sana\'a', 'Aden', 'Taiz', 'Hodeidah', 'Ibb', 'Mukalla']
};

export const INDUSTRY_CATEGORIES = [
  'Technology', 'Hospitality', 'Retail', 'Manufacturing', 'Finance', 'Education', 'Health'
];

export const STATUS_COLORS: Record<string, string> = {
  'Newly opened': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Active': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'Updated': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Temporarily inactive': 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  'Closed': 'bg-rose-500/10 text-rose-400 border-rose-500/20'
};
