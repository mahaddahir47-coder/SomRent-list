import { City, District, Property, Unit, Listing, Amenity, Inquiry, Application } from './types';

export const cities: City[] = [
  { id: 'city-mqd', name_en: 'Mogadishu', name_so: 'Muqdisho' },
  { id: 'city-hrg', name_en: 'Hargeisa', name_so: 'Hargeysa' },
  { id: 'city-grw', name_en: 'Garowe', name_so: 'Garoowe' }
];

export const districts: District[] = [
  { id: 'dist-hodan', cityId: 'city-mqd', name_en: 'Hodan', name_so: 'Hodan' },
  { id: 'dist-abdiaziz', cityId: 'city-mqd', name_en: 'Abdiaziz', name_so: 'Cabdilaasiis' },
  { id: 'dist-wadajir', cityId: 'city-mqd', name_en: 'Wadajir', name_so: 'Wadajir' },
  { id: 'dist-shacab', cityId: 'city-hrg', name_en: 'Shacab', name_so: 'Shacab' },
  { id: 'dist-koodbuur', cityId: 'city-hrg', name_en: 'Koodbuur', name_so: 'Koodbuur' },
  { id: 'dist-grw-ctr', cityId: 'city-grw', name_en: 'Garowe Center', name_so: 'Badhtamaha Garoowe' }
];

export const amenities: Amenity[] = [
  { id: 'am-wifi', name_en: 'High-Speed WiFi', name_so: 'Internet Dheereeya', icon: 'Wifi' },
  { id: 'am-security', name_en: '24/7 Armed Security', name_so: 'Ilaalo Sugan 24/7', icon: 'Shield' },
  { id: 'am-generator', name_en: 'Backup Generator', name_so: 'Matoor Koronto oo Kayd ah', icon: 'Zap' },
  { id: 'am-water', name_en: 'Constant Clean Water', name_so: 'Biyo Joogto ah oo Nadiif ah', icon: 'Droplet' },
  { id: 'am-aircon', name_en: 'Air Conditioning', name_so: 'Qaboojiye (AC)', icon: 'Wind' },
  { id: 'am-parking', name_en: 'Secure Parking', name_so: 'Meel Gawaadhida la dhigto', icon: 'Car' },
  { id: 'am-kitchen', name_en: 'Modern Kitchen', name_so: 'Kijo Casri ah', icon: 'CookingPot' },
  { id: 'am-furnished', name_en: 'Fully Furnished', name_so: 'Gabi ahaanba Qalabaysan', icon: 'Armchair' },
  { id: 'am-garden', name_en: 'Spacious Compound', name_so: 'Barxad Weyn oo Buul leh', icon: 'Trees' }
];

export const properties: Property[] = [
  { id: 'prop-1', title_en: 'Hodan Shabelle Heights', title_so: 'Dabaqa Hodan Shabelle', propertyType: 'apartment', cityId: 'city-mqd', districtId: 'dist-hodan', address_en: 'Shabelle Street, Hodan district', address_so: 'Jidka Shabelle, Hodan', totalUnits: 12 },
  { id: 'prop-2', title_en: 'Lido Beachfront Premium Residency', title_so: 'Guryaha Lido Beach Premium', propertyType: 'house', cityId: 'city-mqd', districtId: 'dist-abdiaziz', address_en: 'Lido Beach Road, Abdiaziz district', address_so: 'Wada dhabarka Lido, Cabdilaasiis', totalUnits: 1 },
  { id: 'prop-3', title_en: 'Wadajir Airport-View Corporate Hub', title_so: 'Dabaqa Kor-ka-arki Wadajir', propertyType: 'office', cityId: 'city-mqd', districtId: 'dist-wadajir', address_en: 'Near International Airport Road', address_so: 'Agagaarka Jidka Garoonka Caalamiga ah', totalUnits: 8 },
  { id: 'prop-4', title_en: 'Shacab Luxury Executive Villa', title_so: 'Daarta Casriga ah ee Shacab', propertyType: 'house', cityId: 'city-hrg', districtId: 'dist-shacab', address_en: 'Diplomatic Enclave, Shacab', address_so: 'Xaafada Dibloomaasiyiinta, Shacab', totalUnits: 1 },
  { id: 'prop-5', title_en: 'Koodbuur Twin Apartments', title_so: 'Guryaha Mataanaha Koodbuur', propertyType: 'apartment', cityId: 'city-hrg', districtId: 'dist-koodbuur', address_en: 'Peace Boulevard, Koodbuur', address_so: 'Jidka Nabada, Koodbuur', totalUnits: 6 },
  { id: 'prop-6', title_en: 'Downtown Garowe Commercial Complex', title_so: 'Ganacsiga Badhtamaha Garoowe', propertyType: 'shop', cityId: 'city-grw', districtId: 'dist-grw-ctr', address_en: 'Main Garaad Road, Garowe', address_so: 'Jidka weyn ee Garaad, Garoowe', totalUnits: 20 },
  { id: 'prop-7', title_en: 'Bulsho Palace Family Compound', title_so: 'Xayndaabka Qoyska ee Bulsho', propertyType: 'compound', cityId: 'city-mqd', districtId: 'dist-hodan', address_en: 'Talex Street, Hodan', address_so: 'Jidka Taleex, Hodan', totalUnits: 1 },
  { id: 'prop-8', title_en: 'Jazeera Coastline Beach House', title_so: 'Guriga Dalxiiska ee Jazeera', propertyType: 'house', cityId: 'city-mqd', districtId: 'dist-wadajir', address_en: 'Jazeera Beach, Wadajir', address_so: 'Xeebta Jaziira, Wadajir', totalUnits: 1 }
];

export const units: Unit[] = [
  { id: 'unit-1a', propertyId: 'prop-1', unitNumber: 'Suite 201', sizeSqM: 120, bedrooms: 3, bathrooms: 2, furnished: true },
  { id: 'unit-1b', propertyId: 'prop-1', unitNumber: 'Suite 302', sizeSqM: 95, bedrooms: 2, bathrooms: 2, furnished: false },
  { id: 'unit-2a', propertyId: 'prop-2', unitNumber: 'Villa Lido', sizeSqM: 350, bedrooms: 5, bathrooms: 4, furnished: true },
  { id: 'unit-3a', propertyId: 'prop-3', unitNumber: 'Office Floor 3', sizeSqM: 180, bedrooms: 0, bathrooms: 2, furnished: false },
  { id: 'unit-4a', propertyId: 'prop-4', unitNumber: 'Villa Shacab', sizeSqM: 280, bedrooms: 4, bathrooms: 3, furnished: true },
  { id: 'unit-5a', propertyId: 'prop-5', unitNumber: 'Flat 4', sizeSqM: 110, bedrooms: 3, bathrooms: 2, furnished: true },
  { id: 'unit-6a', propertyId: 'prop-6', unitNumber: 'Shop B-12', sizeSqM: 45, bedrooms: 0, bathrooms: 0, furnished: false }
];

export const listings: Listing[] = [
  {
    id: 'list-1',
    propertyId: 'prop-1',
    unitId: 'unit-1a',
    title_en: 'Elegant 3-Bedroom Fully Furnished Apartment in Hodan',
    title_so: 'Guri 3 Qol oo Qalabaysan oo Ku yaal Hodan',
    description_en: 'Stunning fully furnished apartment located in the secure and high-demand Shabelle Heights in Hodan. Includes modern premium design, spacious living area, master ensuite bedroom, state-of-the-art kitchen, and full services like standby generator and 24/7 security. Perfect for expats, business travelers, or families.',
    description_so: 'Guri dabaq ah oo aad u qurux badan oo ku yaal dhismaha aadka loo ilaaliyo ee Shabelle Heights ee Hodan. Waxaa ku jira qalabayn casri ah oo dhammaystiran, qol fadhi oo ballaadhan, qolka jiifka ee ugu weyn oo musgushii gaar ah leedahay, jikada casriga ah, iyo adeegyo dhammaystiran sida matoor koronto iyo ilaalo 24/7 ah. Aad ugu habboon dadka ajaanibta ah, socotada ganacsiga ama qoysaska.',
    pricePerMonth: 850,
    depositAmount: 850,
    status: 'available',
    isFeatured: true,
    propertyType: 'apartment',
    cityId: 'city-mqd',
    districtId: 'dist-hodan',
    bedrooms: 3,
    bathrooms: 2,
    furnished: true,
    availableFrom: '2026-06-15',
    amenities: ['am-wifi', 'am-security', 'am-generator', 'am-water', 'am-aircon', 'am-kitchen', 'am-furnished', 'am-parking'],
    photos: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-10T10:00:00Z'
  },
  {
    id: 'list-2',
    propertyId: 'prop-2',
    unitId: 'unit-2a',
    title_en: 'Luxury Beachfront 5-Bedroom Villa at Lido Beach',
    title_so: 'Daar weyn oo Casri ah oo Ku yaal Xeebta Lido (5 Qol)',
    description_en: 'Breathtaking 5-bedroom luxury beachfront villa at Lido Beach, Abdiaziz. Features direct beach access, gated private yard, fully equipped Western-style kitchen, air conditioning throughout, high-security gate with guard room, generator back-up, and sweeping views of the Indian Ocean. Designed to provide comfort and unparalleled security.',
    description_so: 'Daar weyn oo 5 qol oo raaxo leh oo ku taal xeebta Lido ee Cabdilaasiis. Waxay leedahay marin toos ah oo xeebta ah, deyr gaar ah oo la damaanad qaaday, jiko casri ah, qaboojiyeyaal isku xidhan, albaab aad loo ilaaliyo oo qol waardiye leh, matoor koronto iyo muuqaal qurux badan ee badweynta Hindiya. Waxaa loo qaabeeyey raaxadaada iyo amnigaaga.',
    pricePerMonth: 2500,
    depositAmount: 5000,
    status: 'available',
    isFeatured: true,
    propertyType: 'house',
    cityId: 'city-mqd',
    districtId: 'dist-abdiaziz',
    bedrooms: 5,
    bathrooms: 4,
    furnished: true,
    availableFrom: '2026-06-01',
    amenities: ['am-wifi', 'am-security', 'am-generator', 'am-water', 'am-aircon', 'am-kitchen', 'am-furnished', 'am-parking', 'am-garden'],
    photos: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-12T14:30:00Z'
  },
  {
    id: 'list-3',
    propertyId: 'prop-3',
    unitId: 'unit-3a',
    title_en: 'Premium Commercial Office Space near Mogadishu Airport',
    title_so: 'Xafiis Casri ah oo ku dhaw Garoonka Muqdisho',
    description_en: 'Modern high-security office floor of 180 sqm, situated in the strategic Wadajir airport district. Perfect for NGOs, agencies, corporate branches or international teams. Comes with high-speed fiber internet, server room, shared conferencing facilities, backup energy, secure vehicle basement parking, and advanced security escort clearance options.',
    description_so: 'Dabaq xafiis oo casri ah oo 180 mitir oo labajibbaaran ah, kuna yaal aagga istiraatiijiga ah ee Wadajir ee u dhow garoonka diyaaradaha. Aad ugu habboon ururada NGO-yada, shirkadaha yaryar ama kuwa caalamiga ah. Waxay wadataa internet fiber ah oo dheereeya, qol server, agab shirarka, koronto joogto ah, meel hoose oo baabuurta la dhigto iyo nabadgelyo heerkeedu sarreeyo.',
    pricePerMonth: 1800,
    depositAmount: 1800,
    status: 'available',
    isFeatured: false,
    propertyType: 'office',
    cityId: 'city-mqd',
    districtId: 'dist-wadajir',
    bedrooms: 0,
    bathrooms: 2,
    furnished: false,
    availableFrom: '2026-07-01',
    amenities: ['am-wifi', 'am-security', 'am-generator', 'am-water', 'am-aircon', 'am-parking'],
    photos: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-15T08:00:00Z'
  },
  {
    id: 'list-4',
    propertyId: 'prop-4',
    unitId: 'unit-4a',
    title_en: 'Executive 4-Bedroom Gated Villa in Shacab, Hargeisa',
    title_so: 'Daar Casri ah oo 4 Qol oo ku taal Shacab, Hargeysa',
    description_en: 'Highly secure executive 4-bedroom villa located within the highly desirable diplomatic area of Shacab, Hargeisa. Pristine modern garden, solar hot water system, master layout, massive compound for entertaining, high ceiling reception, secure gatehouses, and premium imported furnishings. Beautiful sunset views and friendly neighbourhood.',
    description_so: 'Daar aad u ammaan badan oo 4 qol oo ku taal aagga caanka ah ee loo yaqaan Shacab degmada Hargeysa. Waxaa ku yaal beer casri ah, nidaam biyo kulul oo ku shaqeeya cadceedda, qol fadhi weyn, barxad aad u ballaadhan oo martida lagu qaabilo, iyo guryo ilaalo oo ku dhex jira xayndaabka. Muuqaal qurux badan ee qorrax dhaca iyo daris wanaagsan.',
    pricePerMonth: 1200,
    depositAmount: 1200,
    status: 'available',
    isFeatured: true,
    propertyType: 'house',
    cityId: 'city-hrg',
    districtId: 'dist-shacab',
    bedrooms: 4,
    bathrooms: 3,
    furnished: true,
    availableFrom: '2026-06-20',
    amenities: ['am-wifi', 'am-security', 'am-water', 'am-kitchen', 'am-furnished', 'am-parking', 'am-garden'],
    photos: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-18T12:00:00Z'
  },
  {
    id: 'list-5',
    propertyId: 'prop-5',
    unitId: 'unit-5a',
    title_en: 'Modern 3-Bedroom Family Flat in Koodbuur, Hargeisa',
    title_so: 'Guri Dabaq 3 Qol oo Raaxo leh, Koodbuur, Hargeysa',
    description_en: 'A bright, second-floor 3-bedroom family apartment. Located on Peace Boulevard in Koodbuur district. Includes high-quality tile finishing, dedicated kitchen balcony, 24/7 reliable water supply (local bore well line + large gravity tanks), high walled security gate with electronic tag access and low monthly utility rate billing.',
    description_so: 'Ziyada oo ifaysa, dabaqa labaad guri dabaq ah oo 3 qol qoys ah oo ku yaal Wada Nabadda ee degmada Koodbuur. Dabaqan wuxuu leeyahay dhammaystir tayo leh oo marmar ah, balakoon jiko ah, biyo joogto ah 24/7 (khadka ceelka ee agagaarka iyo taangiyada kaydka weyn), irid ammaan ah oo gidaar sare leh iyo bil kasta biilal jaban.',
    pricePerMonth: 550,
    depositAmount: 550,
    status: 'available',
    isFeatured: false,
    propertyType: 'apartment',
    cityId: 'city-hrg',
    districtId: 'dist-koodbuur',
    bedrooms: 3,
    bathrooms: 2,
    furnished: true,
    availableFrom: '2026-06-10',
    amenities: ['am-wifi', 'am-security', 'am-water', 'am-kitchen', 'am-furnished', 'am-parking'],
    photos: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-20T09:15:00Z'
  },
  {
    id: 'list-6',
    propertyId: 'prop-6',
    unitId: 'unit-6a',
    title_en: 'Spacious Roadside Retail Shop Front in Garowe Center',
    title_so: 'Hool Dukaan oo ku yaal Badhtamaha Garoowe Jidka Weyn',
    description_en: 'High visibility retail store unit of 45 sqm located right on the famous Garaad Road, Downtown Garowe. Excellent foot traffic, massive glass storefront, fully air-conditioned, connected to reliable city electricity grid and emergency back-up solar-diesel microgrid, and fitted with high-security electric rolling shutters.',
    description_so: 'Dukaan leh muuqaal aad u sareeya oo 45 mitir labajibbaaran ah oo ku yaal jidka caanka ah ee Garaad Road, badhtamaha Garoowe. Dhaqdhaqaaq dadweyne oo aad u fiican, muraayad weyn oo dukaanka looga muuqdo, qaboojiye buuxa, kuna xidhan korantada magaalada iyo matoor kayd ah oo cadceed iyo naasofeel ku shaqeeya, albaabna leh shatigga koronto ee birta ah.',
    pricePerMonth: 380,
    depositAmount: 500,
    status: 'available',
    isFeatured: true,
    propertyType: 'shop',
    cityId: 'city-grw',
    districtId: 'dist-grw-ctr',
    bedrooms: 0,
    bathrooms: 0,
    furnished: false,
    availableFrom: '2026-06-05',
    amenities: ['am-security', 'am-generator', 'am-water', 'am-aircon', 'am-parking'],
    photos: [
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-22T16:45:00Z'
  },
  {
    id: 'list-7',
    propertyId: 'prop-7',
    unitId: undefined,
    title_en: 'Massive Gated 8-Bedroom Family Compound in Taleex, Hodan',
    title_so: 'Xayndaab Guri oo Weyn oo 8 Qol ah, Taleex, Hodan',
    description_en: 'Incredible dual-structured family compound featuring an 8-bedroom mansion and self-contained security quarters. Equipped with automated security gates, a gorgeous high-walled private garden compound, 24/7 solar battery backup combined with an industrial silent generator, separate external kitchen, water purification filter system, and parking spacing for up to 6 vehicles. Safe zone area.',
    description_so: 'Xayndaab qoys oo aad u weyn oo ka kooban guri 8 qol ah iyo guryo gaar ah oo loogu talagalay ilaalada. Waxaa ku qalabaysan albaabo ammaan oo toos ah, buul iyo beer gidaar sare leh, batari cadceedda oo koronto bixiya 24/7 iyo matoor aamusan, kijo ballaadhan oo dibada ah, filtarka nadiifinta biyaha, iyo meel baabuurta la dhigo oo ku habboon ilaa 6 gaari.',
    pricePerMonth: 3200,
    depositAmount: 6000,
    status: 'available',
    isFeatured: true,
    propertyType: 'compound',
    cityId: 'city-mqd',
    districtId: 'dist-hodan',
    bedrooms: 8,
    bathrooms: 6,
    furnished: false,
    availableFrom: '2026-07-15',
    amenities: ['am-security', 'am-generator', 'am-water', 'am-parking', 'am-garden'],
    photos: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-25T11:30:00Z'
  },
  {
    id: 'list-8',
    propertyId: 'prop-8',
    unitId: undefined,
    title_en: 'Private Sunset Beach House at Jazeera Beach, Mogadishu',
    title_so: 'Guriga Xeebta ee Jaziira (Ku haboon Dalxiiska)',
    description_en: 'Beautiful 3-bedroom vacation or corporate beach home located right on the clean sands of Jazeera Beach, Mogadishu. Magnificent sunset terraces, modern high-wall perimeter protection, clean internal water plumbing, complete luxury furniture, and full backup security services. Excellent for weekend family getaways, retreats, or private events.',
    description_so: 'Guri dalxiis oo 3 qol ah oo aad u qurux badan oo ku yaal xeebta nadiifta ah ee Jaziira ee Muqdisho. Terras ballaadhan oo lagala socdo qorrax dhaca, gidaar adag oo ammaan, nidaamka tuubooyinka biyaha oo nadiif ah, qalabayn heer sare ah, iyo adeegyo ammaan oo dhammaystiran. Ku habboon tamashlaha qoyska dhammaadka toddobaadka ama shirarka gaarka ah.',
    pricePerMonth: 1500,
    depositAmount: 1500,
    status: 'available',
    isFeatured: false,
    propertyType: 'house',
    cityId: 'city-mqd',
    districtId: 'dist-wadajir',
    bedrooms: 3,
    bathrooms: 2,
    furnished: true,
    availableFrom: '2026-06-01',
    amenities: ['am-wifi', 'am-security', 'am-generator', 'am-water', 'am-kitchen', 'am-furnished', 'am-parking', 'am-garden'],
    photos: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-26T14:10:00Z'
  },
  {
    id: 'list-9',
    propertyId: 'prop-1',
    unitId: 'unit-1b',
    title_en: 'Unfurnished Cozy 2-Bedroom Flat, Shabelle Heights, Hodan',
    title_so: 'Apartmar 2 Qol ah oo Shabelle Heights ku yaal (Aan qalabaysnayn)',
    description_en: 'Clean, brand new unfurnished 2-bedroom suite in Hodan Shabelle Heights. Comes with high walled security, shared lift elevator, consistent municipal water line connection with filter, gated guarded parking spaces, and standby generator power for common lighting and appliances. Highly affordable rental rates for long-term lease seekers.',
    description_so: 'Guri dabaq cusub oo nadiif ah 2 qol ah oo ku yaal dhismaha Shabelle Heights ee Hodan, aan qalabaysnayn. Aad u ammaan badan, wuxuu leeyahay liftiga la wadaago, biyaha dowladda hoose oo nadiif ah, meel baabuurta la dhigto ee waardiye ka ag dhow yahay, iyo koronto matoor oo joogto ah. Qiimo aad u jaban oo ku fiican kirada muddada dheer.',
    pricePerMonth: 450,
    depositAmount: 450,
    status: 'available',
    isFeatured: false,
    propertyType: 'apartment',
    cityId: 'city-mqd',
    districtId: 'dist-hodan',
    bedrooms: 2,
    bathrooms: 2,
    furnished: false,
    availableFrom: '2026-06-30',
    amenities: ['am-security', 'am-generator', 'am-water', 'am-kitchen', 'am-parking'],
    photos: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-27T10:00:00Z'
  },
  {
    id: 'list-10',
    propertyId: 'prop-5',
    unitId: undefined,
    title_en: 'Affordable 1-Bedroom Apartment in Koodbuur, Hargeisa',
    title_so: 'Guri Jaban oo Studio ah (1 Qol) oo ku yaal Koodbuur, Hargeysa',
    description_en: 'Perfect studio apartment of 1 bedroom and 1 private bathroom, ideal for single working professionals, students, or young couples in Hargeisa. Safe secure building block, high-speed shared Wi-Fi, tile finishing, separate compact kitchenette space, and within short walking distance to universities and major public transport lines.',
    description_so: 'Guri studio ah oo aad u habboon oo ka kooban 1 qol oo jiif iyo 1 musgushood gaar ah ah, kuna habboon dadka keligood shaqeeya, ardayda ama lamaanayaasha dhowaan is guursaday ee Hargeysa. Dhismo ammaan ah, internet wadaag ah, dhammays ku teedsan marmarka iyo jikada yar ee u dhow, wuxuuna masaafo kooban u jiraa jaamacadaha iyo xarumaha laga raaco gaadiidka dadwaynaha.',
    pricePerMonth: 280,
    depositAmount: 280,
    status: 'available',
    isFeatured: false,
    propertyType: 'apartment',
    cityId: 'city-hrg',
    districtId: 'dist-koodbuur',
    bedrooms: 1,
    bathrooms: 1,
    furnished: false,
    availableFrom: '2026-06-01',
    amenities: ['am-wifi', 'am-security', 'am-water', 'am-kitchen', 'am-parking'],
    photos: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-28T09:00:00Z'
  },
  {
    id: 'list-11',
    propertyId: 'prop-3',
    unitId: undefined,
    title_en: 'Corporate Executive Boardroom & Shared Co-working Suite',
    title_so: 'Xafiisyo iyo Goobo Wada-Shaqayneed oo ku yaal Wadajir',
    description_en: 'Premium co-working desk space and meeting boardroom facility on airport road. Fully furnished with high-end ergonomic chairs and mahogany tables, super-fast fiber internet with automated failover backup, massive audio-visual presentation equipment, dual diesel standby generator arrays, and 24-hour access passes.',
    description_so: 'Xafiisyo casri ah oo ballaadhan iyo miisas wada-shaqayneed oo ku yaal jidka garoonka ee Wadajir. Waxay u qalabaysan yihiin kuraas aad u raaxo badan iyo miisas qaali ah, internet fiber aad u dheereeya, qalabka codka iyo muuqaalka ee shirarka, koronto micro-grid weyn oo matoorro isku xidhan, iyo kaararka gelitaanka 24-ka saac ah.',
    pricePerMonth: 1200,
    depositAmount: 1200,
    status: 'pending', // Pending status (won't display or will show with appropriate badges if required, business rules state: Only available listings shown publicly! Wait: "Listing status can be available, pending, rented, hidden. Only available listings should be shown publicly". We will filter for 'available' in public search, but display other states correctly if checked via direct URL/admin, ensuring we follow the precise rules!)
    isFeatured: false,
    propertyType: 'office',
    cityId: 'city-mqd',
    districtId: 'dist-wadajir',
    bedrooms: 0,
    bathrooms: 2,
    furnished: true,
    availableFrom: '2026-06-12',
    amenities: ['am-wifi', 'am-security', 'am-generator', 'am-water', 'am-aircon', 'am-kitchen', 'am-furnished', 'am-parking'],
    photos: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-29T11:00:00Z'
  },
  {
    id: 'list-12',
    propertyId: 'prop-1',
    unitId: undefined,
    title_en: 'Premium Multi-Family Gated Compound (All Suite Luxury)',
    title_so: 'Xayndaab Guryo Casri ah oo Wadajir ah (Aad u Sugan)',
    description_en: 'A superb gated micro-compound with two major residential floors, comprising multiple large suites. Ideal for embassy compounds, diplomatic delegations, or international business headquarters. Full solar security floodlights, heavy iron gates with military guard clearing, underground massive concrete water cisterns, and satellite broadband dish setup.',
    description_so: 'Xayndaab guryo oo aad u casrisan oo leh laba dabaq oo deegaan oo waaweyn, kana kooban qaybo badan dhexdiisa. Ku habboon dhismaha safaaradaha, ururada caalamiga ah ee UN-ta ama xarumaha shirkadaha waaweyn. Waxay leedahay nalalka tamarta cadceedda ee amniga, albaabo bir weyn oo adag oo waardiye milatari leeyahay, kayd biyood oo aad u ballaadhan oo dhulka hoostiisa ah.',
    pricePerMonth: 4500,
    depositAmount: 9000,
    status: 'rented', // Rented status (business rules say: Only available listings should be shown publicly, so we filter it from normal searches, but detail can resolve)
    isFeatured: false,
    propertyType: 'compound',
    cityId: 'city-mqd',
    districtId: 'dist-hodan',
    bedrooms: 10,
    bathrooms: 8,
    furnished: true,
    availableFrom: '2026-08-01',
    amenities: ['am-wifi', 'am-security', 'am-generator', 'am-water', 'am-aircon', 'am-kitchen', 'am-furnished', 'am-parking', 'am-garden'],
    photos: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-05-30T15:00:00Z'
  }
];

export const sampleInquiries: Inquiry[] = [
  {
    id: 'inq-1',
    listingId: 'list-1',
    name: 'Ahmed Bile',
    phone: '+252 61 555 1234',
    email: 'ahmed.bile@example.com',
    preferredMoveInDate: '2026-06-20',
    message: 'Hello, I am deeply interested in this furnished apartment. I work for an international agency in Hodan. Is it possible to arrange a physical view this Thursday evening?',
    createdAt: '2026-05-24T09:00:00Z'
  },
  {
    id: 'inq-2',
    listingId: 'list-1',
    name: 'Faduma Omar',
    phone: '+252 61 777 9876',
    email: 'faduma.omar@example.com',
    preferredMoveInDate: '2026-06-18',
    message: 'Kani waa guri aad u qurux badan. Ma ka kooban yahay koranto joogto ah oo matoorka la damaanad qaaday? Fadlan ila soo xiriir.',
    createdAt: '2026-05-25T14:45:00Z'
  },
  {
    id: 'inq-3',
    listingId: 'list-2',
    name: 'Abdirahman Ali',
    phone: '+252 61 888 2345',
    email: 'abdi.ali@example.com',
    preferredMoveInDate: '2026-06-05',
    message: 'We are looking to secure this beach villa for our corporate executive visiting Somalia next month. We will need full high-level armed security support, which we see is listed. Please send lease agreement details.',
    createdAt: '2026-05-26T11:20:00Z'
  },
  {
    id: 'inq-4',
    listingId: 'list-4',
    name: 'Muna Dahir',
    phone: '+252 63 444 5678',
    email: 'muna.dahir@example.com',
    preferredMoveInDate: '2026-07-01',
    message: 'Salaam, ma ku daraysaan biilka biyaha qiimaha bishii mise waa gooni? Sidoo kale, beerta yaa nadiifiya? Mahadsanidiin.',
    createdAt: '2026-05-27T16:30:00Z'
  },
  {
    id: 'inq-5',
    listingId: 'list-5',
    name: 'Hassan Jama',
    phone: '+252 63 999 4321',
    email: 'hassan.jama@example.com',
    preferredMoveInDate: '2026-06-15',
    message: 'Highly interested in this Koodbuur property. Does the rent require 3 months advance or is 1 month deposit and 1 month rent acceptable?',
    createdAt: '2026-05-28T10:15:00Z'
  },
  {
    id: 'inq-6',
    listingId: 'list-6',
    name: 'Mustafa Farah',
    phone: '+252 90 777 5544',
    email: 'mustafa.farah@example.com',
    preferredMoveInDate: '2026-06-10',
    message: 'Sodhow. Waxaan doonayaa inaan dukaanka u furo ganacsi dhar ah oo casri ah. Ma ku yaal meel u dhow Wadada Garaad oo gaadiidka si fiican u soo joogsadaan? Mahadsanid.',
    createdAt: '2026-05-29T08:50:00Z'
  },
  {
    id: 'inq-7',
    listingId: 'list-7',
    name: 'Sarah Peterson',
    phone: '+252 61 123 4567',
    email: 's.peterson@humanitarian.org',
    preferredMoveInDate: '2026-08-01',
    message: 'We are seeking a high-security compound for our incoming humanitarian logistical hub team. The Hodan compound seems perfect. We would like to initiate an official procurement vetting inquiry.',
    createdAt: '2026-05-30T12:00:00Z'
  },
  {
    id: 'inq-8',
    listingId: 'list-8',
    name: 'Khadar Yassin',
    phone: '+252 61 900 8800',
    email: 'khadar.yassin@example.com',
    preferredMoveInDate: '2026-06-08',
    message: 'Waxaan rabaa inaan gurigan u kireysto qoyskaygii oo fasax u imaanaya Muqdisho. Ma leedahay ilaalo gaar ah xeebta dhexdeeda oo amni ah?',
    createdAt: '2026-05-31T15:20:00Z'
  }
];

export const sampleApplications: Application[] = [
  {
    id: 'app-1',
    listingId: 'list-1',
    name: 'Mohamud Egal',
    phone: '+252 61 666 4433',
    email: 'mohamed.egal@un.org',
    occupation: 'UN Humanitarian Logistics Officer',
    incomeRange: '$3000+',
    householdSize: 3,
    preferredMoveInDate: '2026-06-25',
    notes: 'I am looking for a quiet, highly secure place for myself and my two brothers visiting. My work is with UN compound nearby. I have excellent tenant references in Mogadishu.',
    createdAt: '2026-05-26T11:00:00Z'
  },
  {
    id: 'app-2',
    listingId: 'list-4',
    name: 'Nasra Warsame',
    phone: '+252 63 333 2211',
    email: 'nasra.w@somfund.org',
    occupation: 'Senior Financial Analyst',
    incomeRange: '$1500 - $3000',
    householdSize: 4,
    preferredMoveInDate: '2026-07-01',
    notes: 'Aad baan u jecelahay dhismahan Shacab ee Hargeysa. Qoyskaygu waa 4 qof, gabadhayda yarna waxay aadaa dugsiga agagaarka ah. Waxaan bixin karaa kirada 2 bilood oo hormaris ah.',
    createdAt: '2026-05-28T14:30:00Z'
  },
  {
    id: 'app-3',
    listingId: 'list-5',
    name: 'Yafiis Daud',
    phone: '+252 63 555 7777',
    email: 'yafiis.daud@telecom.so',
    occupation: 'Telecom Network Engineer',
    incomeRange: '$1000 - $1500',
    householdSize: 2,
    preferredMoveInDate: '2026-06-15',
    notes: 'Fully functional furnished flat in Koodbuur matches my requirements perfectly. Quick move-in date since currently my house lease is ending in 2 weeks.',
    createdAt: '2026-05-29T16:00:00Z'
  },
  {
    id: 'app-4',
    listingId: 'list-6',
    name: 'Guled Barre',
    phone: '+252 90 123 9876',
    email: 'guled.barre@dhabshiil.com',
    occupation: 'Retail Business Owner & Partner',
    incomeRange: '$1500 - $3000',
    householdSize: 1, // Store operations
    preferredMoveInDate: '2026-06-12',
    notes: 'Expanding our retail business from Bosaso to Garowe. This shop front is perfect. High financial health verification check possible if requested.',
    createdAt: '2026-05-30T10:15:00Z'
  }
];
