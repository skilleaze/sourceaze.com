// Cities and towns. Only batches up to LIVE_BATCH are built.
// To open the next batch: give every city in it a note (one or two true, checked sentences), 3 or 4 sectors and its languages, then raise LIVE_BATCH by 1.
export const LIVE_BATCH = 1;
// Cities open 8 at a time. Set WAVE to 1 for the first publish and add 1 a week if Google indexes the pages. 99 = every city in the live batches.
export const WAVE = 1;
export const FIRST = ["dubai", "abu-dhabi", "sharjah", "ajman", "al-ain", "ras-al-khaimah", "fujairah", "umm-al-quwain"];
export const SECTOR = {
 "port": "ports and trade",
 "tour": "hotels, travel and restaurants",
 "health": "hospitals and clinics",
 "edu": "colleges and training",
 "it": "technology and offices",
 "gov": "government and public services",
 "agri": "farming and food",
 "ind": "factories and engineering",
 "retail": "shops and local services",
 "fin": "banking and finance",
 "con": "property and construction",
 "energy": "energy and its suppliers",
 "craft": "textiles, jewellery and crafts",
 "media": "media, events and film"
};
// Working week for each country. Add a country here before its first city goes live.
export const COUNTRY = {
 "India": {
  "week": "Many businesses in India work Monday to Saturday."
 },
 "UAE": {
  "week": "Most offices in the UAE work Monday to Friday."
 },
 "Qatar": {
  "week": "The weekend in Qatar is usually Friday and Saturday."
 },
 "Saudi Arabia": {
  "week": "The weekend in Saudi Arabia is usually Friday and Saturday."
 },
 "Oman": {
  "week": "The weekend in Oman is usually Friday and Saturday."
 },
 "Kuwait": {
  "week": "The weekend in Kuwait is usually Friday and Saturday."
 },
 "Bahrain": {
  "week": "The weekend in Bahrain is usually Friday and Saturday."
 },
 "Singapore": {
  "week": "Most offices in Singapore work Monday to Friday."
 }
};
export const CITIES = [
 {"slug": "dubai", "name": "Dubai", "country": "UAE", "batch": 1, "near": "uae", "note": "Dubai's homes run from towers in the Marina and Downtown to villa communities further inland.", "sectors": ["con", "tour", "port", "fin"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "abu-dhabi", "name": "Abu Dhabi", "country": "UAE", "batch": 1, "near": "uae", "note": "Abu Dhabi spreads across islands and the mainland, with large family villas and waterfront towers.", "sectors": ["energy", "gov", "fin", "tour"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "sharjah", "name": "Sharjah", "country": "UAE", "batch": 1, "near": "uae", "note": "Sharjah is known for its museums, heritage areas and family neighbourhoods.", "sectors": ["ind", "edu", "retail"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "ajman", "name": "Ajman", "country": "UAE", "batch": 1, "near": "uae", "note": "Ajman is the smallest emirate by area, with a compact beachfront city.", "sectors": ["ind", "con", "retail"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "ras-al-khaimah", "name": "Ras Al Khaimah", "country": "UAE", "batch": 1, "near": "uae", "note": "Ras Al Khaimah has beaches, desert and the Hajar mountains, including Jebel Jais.", "sectors": ["ind", "tour", "con"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "al-ain", "name": "Al Ain", "country": "UAE", "batch": 1, "near": "uae", "note": "Al Ain is an inland garden city known for its oases and the mountain Jebel Hafeet.", "sectors": ["edu", "agri", "tour"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "fujairah", "name": "Fujairah", "country": "UAE", "batch": 1, "near": "uae", "note": "Fujairah is on the UAE's east coast, facing the Gulf of Oman, with mountains behind.", "sectors": ["port", "tour", "energy"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "umm-al-quwain", "name": "Umm Al Quwain", "country": "UAE", "batch": 1, "near": "uae", "note": "Umm Al Quwain is the least populated of the seven emirates, on the coast between Ajman and Ras Al Khaimah.", "sectors": ["ind", "tour", "agri"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "khor-fakkan", "name": "Khor Fakkan", "country": "UAE", "batch": 1, "near": "uae", "note": "Khor Fakkan is a port and beach town belonging to Sharjah on the east coast.", "sectors": ["port", "tour", "retail"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "hatta", "name": "Hatta", "country": "UAE", "batch": 1, "near": "uae", "note": "Hatta is a mountain exclave of Dubai near the border with Oman, visited for its dam and trails.", "sectors": ["tour", "retail", "agri"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "kalba", "name": "Kalba", "country": "UAE", "batch": 1, "near": "uae", "note": "Kalba is a town of the emirate of Sharjah on the east coast, known for its mangroves.", "sectors": ["tour", "agri", "retail"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "dibba", "name": "Dibba", "country": "UAE", "batch": 1, "near": "uae", "note": "Dibba is a coastal area in the north east, shared between Fujairah, Sharjah and Oman.", "sectors": ["tour", "agri", "retail"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "ruwais", "name": "Ruwais", "country": "UAE", "batch": 1, "near": "uae", "note": "Ruwais is an industrial town in the Al Dhafra region of Abu Dhabi, built around oil and gas.", "sectors": ["energy", "ind", "retail"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "madinat-zayed", "name": "Madinat Zayed", "country": "UAE", "batch": 1, "near": "uae", "note": "Madinat Zayed is the main town of the Al Dhafra region in Abu Dhabi.", "sectors": ["energy", "agri", "gov"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]},
 {"slug": "dhaid", "name": "Al Dhaid", "country": "UAE", "batch": 1, "near": "uae", "note": "Al Dhaid is an oasis town in Sharjah known for its farms and weekend market.", "sectors": ["agri", "retail", "edu"], "lang": ["Arabic", "English", "Hindi", "Malayalam"]}
];
