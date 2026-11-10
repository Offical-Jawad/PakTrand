const fs = require('fs');
const path = require('path');

const citiesFilePath = path.join(__dirname, 'cities.js');
let citiesContent = fs.readFileSync(citiesFilePath, 'utf8');

const newCities = require('./new_cities_data.json');

// Find insertion point before `];`
const endBracketIdx = citiesContent.lastIndexOf('];');
if (endBracketIdx === -1) {
  console.error("Could not find ]; in cities.js");
  process.exit(1);
}

let currentId = 184;

const placeholderImages = [
  "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
  "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
  "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
];

let additionSnippet = ',\n  // ═══════════════════════════════════════════════════════════\n  // ALL PAKISTAN ADDITIONAL CITIES (Small, Medium & Large)\n  // ═══════════════════════════════════════════════════════════\n';

newCities.forEach((c, idx) => {
  currentId++;
  const img = placeholderImages[idx % placeholderImages.length];
  additionSnippet += `  {
    id: ${currentId},
    nameEn: "${c.nameEn}", name_en: "${c.nameEn}",
    nameUr: "${c.nameUr}", name_ur: "${c.nameUr}",
    slug: "${c.slug}", province: "${c.province}", province_ur: "${c.province_ur}", provinceSlug: "${c.provinceSlug}",
    tagline_en: "${c.tagline_en}", tagline_ur: "${c.tagline_ur}",
    population: "${c.population}", count: ${c.count},
    image: "${img}",
    featured: false
  }${idx === newCities.length - 1 ? '' : ',\n'}`;
});

const updatedCitiesFile = citiesContent.slice(0, endBracketIdx) + additionSnippet + '\n' + citiesContent.slice(endBracketIdx);
fs.writeFileSync(citiesFilePath, updatedCitiesFile, 'utf8');

console.log(`Successfully merged! Total cities now: ${currentId}`);
