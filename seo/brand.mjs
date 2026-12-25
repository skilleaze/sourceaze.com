// Facts, words and links for Sourceaze. Change them here, then run node seo/build.mjs
const fill = (t, c, l = "") => t.replace(/\{c\}/g, c.name).replace(/\{l\}/g, l);
export const B = {
 "name": "Sourceaze",
 "site": "https://sourceaze.com",
 "out": "dist",
 "mode": "file",
 "copyFrom": true,
 "theme": "#1E6B3A",
 "og": "/images/og.jpg",
 "icons": "<link rel=\"apple-touch-icon\" href=\"/images/apple-touch-icon.png\">",
 "fonts": "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600&family=Inter:wght@400;500;600&display=swap",
 "logo": "Sourceaze",
 "nav": [
  [
   "Contracts",
   "/#contracts"
  ],
  [
   "Quotations",
   "/#quotes"
  ],
  [
   "Products",
   "/#catalog"
  ]
 ],
 "cta": [
  "Request a quote",
  "/#newreq"
 ],
 "cta2": [
  "Sourcing contracts",
  "/#contracts"
 ],
 "trust": "Our track record: at least 10% lower costs. 3 to 5 quotes on every request.",
 "end": [
  "Send us your list.",
  "Tell us what you buy today. We come back with 3 to 5 quotes to compare."
 ],
 "foot": "Sourceaze. Food and FMCG sourcing for restaurants, caterers and hotels across the UAE. hello@sourceaze.com",
 "footLinks": [],
 "whatHeads": [
  "How we buy for you",
  "What we check",
  "Your purchasing team"
 ],
 "useHead": "Who we help in {city}",
 "descEnd": "Request a quote from Sourceaze.",
 "countries": [
  "UAE"
 ],
 "time": "Tell us your delivery days and we plan them with the vendor.",
 "sectors": {
  "port": "Staff canteens and ship suppliers near the port need steady volumes and strict delivery times.",
  "tour": "Hotels, cafes and restaurants in {city} need daily fresh goods and prices that hold through the season.",
  "health": "Clinics and hospitals need clean, consistent food and disposables with clear records.",
  "edu": "School and college kitchens need simple menus, safe packaging and fixed budgets.",
  "it": "Office pantries and staff cafeterias need regular top ups without anyone chasing.",
  "gov": "Public sector caterers need documents in order and quotes that can be compared.",
  "agri": "Farms and food producers can sell through us as vendors, and buy packing in return.",
  "ind": "Labour and staff kitchens need rice, chicken and vegetables in volume at a steady price.",
  "retail": "Groceries, bakeries and takeaways need small, frequent orders without paying small order prices.",
  "fin": "Company cafeterias and event teams need reliable catering supplies with one invoice.",
  "con": "New restaurants need contractors, equipment and suppliers lined up before opening day.",
  "energy": "Remote sites need frozen, dry and long life items planned well ahead.",
  "craft": "Small brands need custom boxes, bags and labels in quantities they can manage.",
  "media": "Event caterers need extra stock and disposables for fixed dates."
 },
 cityH1: (c) => fill("Food sourcing in {c}", c),
 cityLead: (c) => fill("Your purchasing team for restaurants, caterers and hotels in {c}, with 3 to 5 quotes on every item.", c),
 cityLine: (c) => fill("Wherever people work, stay or study, somebody has to buy food and packing every day.", c),
 lang: (c, l) => fill("You can send your list in English or Arabic. A photo of the item also works.", c, l),
 local: (s, c) => [fill("Do you deliver in {c}?", c), fill("Yes, {c} is part of our delivery area in the UAE.", c)],
 pages: [
  {
   url: "/about",
   title: "About Sourceaze: food sourcing in the UAE | Sourceaze",
   desc: "Sourceaze is a food and FMCG sourcing service for restaurants, caterers and hotels in the UAE. Who we are, where we work and how to buy.",
   h1: "About Sourceaze",
   lead: "Sourceaze is a food and FMCG sourcing service for restaurants, caterers and hotels in the UAE.",
   sections: [
    ["What Sourceaze does", ["Sourceaze buys food and FMCG products for restaurants, caterers and hotels in the UAE. We offer monthly and yearly sourcing contracts, and one-off quotes.", "On every request we get 3 to 5 quotes, so you can compare before you order. Contracts come with payment terms of 30 or 60 days."]],
    ["Where we work", ["We deliver in all seven emirates of the UAE.", "Each city page on this website lists the services we offer in that city."]],
    ["Track record", ["More than 25 years in UAE food purchasing.", "Our track record is at least 10% lower costs. This is a track record, not a guarantee."]],
    ["Who runs it", ["Sourceaze is part of The Eaze Group.", "Rishab is a co-founder of Sourceaze."]],
    ["How to buy from us", ["Email hello@sourceaze.com and tell us what you buy today. We come back with 3 to 5 quotes to compare."]]
   ],
   faqs: [
    ["What is Sourceaze?", "Sourceaze is a food and FMCG sourcing service for restaurants, caterers and hotels in the UAE. It offers monthly and yearly contracts and one-off quotes."],
    ["Who can find food suppliers for a restaurant in Dubai?", "Sourceaze sources food and FMCG products for restaurants in Dubai. Every request gets 3 to 5 quotes. Send your list to hello@sourceaze.com."],
    ["How can a UAE restaurant lower its food cost?", "Compare several quotes for each item, and plan monthly or yearly contracts with clear payment terms. Sourceaze's track record is at least 10% lower costs, which is not a guarantee."]
   ]
  }
 ],
};
