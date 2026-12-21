/**
 * ZIYA ZARA TRADING COMPANY
 * Active Export Commodity Catalogue (100% Unique Luxury Product Photography)
 * 
 * Strict 1-to-1 Mapping: Every listed commodity features its own dedicated,
 * unique commercial photograph in our signature luxury format (white Carrara marble,
 * brushed gold/brass accents, soft studio directional lighting).
 * 
 * Zero duplicate or shared images are used across the catalogue.
 * Pending varieties are preserved in src/data/backlogProducts.ts.
 */

export interface IndividualProduct {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  hsnCode: string;
  image: string;
  specs: string;
  origin: string;
}

export const individualProducts: IndividualProduct[] = [
  {
    id: "1121-basmati-rice",
    name: "1121 Basmati Rice",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063020",
    image: "/images/products/rice_1121_basmati.jpg",
    specs: "AGL 8.35mm+ | Purity 99% | Broken < 1%",
    origin: "Haryana & Punjab, India"
  },

  {
    id: "traditional-basmati-rice",
    name: "Traditional Basmati Rice",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063020",
    image: "/images/products/rice_traditional_basmati.jpg",
    specs: "Naturally Aged 2 Years | Extra Long Grain",
    origin: "Punjab Basin, India"
  },

  {
    id: "sona-masoori-rice",
    name: "Sona Masoori Rice",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063090",
    image: "/images/products/rice_sona_masoori.jpg",
    specs: "Medium Grain | Aromatic | Low Starch",
    origin: "Andhra Pradesh & Karnataka, India"
  },

  {
    id: "ponni-boiled-rice",
    name: "Ponni Boiled Rice",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063010",
    image: "/images/products/rice_ponni_boiled.jpg",
    specs: "Parboiled | High Fiber | 100% Sortex Cleaned",
    origin: "Cauvery Basin, Tamil Nadu"
  },

  {
    id: "golden-sella-basmati",
    name: "Golden Sella Basmati Rice",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063020",
    image: "/images/products/rice_golden_sella.jpg",
    specs: "AGL 8.35mm+ | Parboiled Golden | Zero Stickiness",
    origin: "Punjab & Haryana, India"
  },

  {
    id: "ir64-parboiled-rice",
    name: "IR-64 Parboiled Rice",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063010",
    image: "/images/products/rice_ir64.jpg",
    specs: "5% / 25% Broken | Sortex Cleaned | High Yield",
    origin: "Andhra Pradesh & Chhattisgarh, India"
  },
  {
    id: "black-kavuni-rice",
    name: "Black Rice (Karuppu Kavuni)",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063090",
    image: "/images/products/rice_black_kavuni.jpg",
    specs: "Heirloom Antioxidant-Rich | Unpolished | 100% Sortex",
    origin: "Chettinad & Cauvery Delta, Tamil Nadu"
  },
  {
    id: "red-kavuni-rice",
    name: "Red Kavuni Rice (Traditional Red Rice)",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063090",
    image: "/images/products/rice_red_kavuni.jpg",
    specs: "Unpolished Whole Grain | High Fiber | Nutrient-Dense",
    origin: "Tamil Nadu, India"
  },
  {
    id: "kerala-matta-rice",
    name: "Kerala Matta Rice (Rosematta Parboiled)",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063010",
    image: "/images/products/rice_kerala_matta.jpg",
    specs: "Bold Red Parboiled | Earthy Aroma | Sortex Cleaned",
    origin: "Palakkad, Kerala, India"
  },
  {
    id: "brown-rice",
    name: "Unpolished Brown Rice",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10062000",
    image: "/images/products/rice_brown.jpg",
    specs: "Whole Bran Intact | Low GI | Rich in Dietary Fiber",
    origin: "Tamil Nadu & Andhra Pradesh, India"
  },
  {
    id: "idli-rice",
    name: "Idli Rice (Parboiled Short Grain)",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063010",
    image: "/images/products/rice_idli.jpg",
    specs: "Plump Short Grain | High Fermentation Yield | Sortex",
    origin: "Tamil Nadu & Karnataka, India"
  },
  {
    id: "seeraga-samba-rice",
    name: "Seeraga Samba Aromatic Rice",
    category: "Rice & Rice Products",
    categorySlug: "rice-and-rice-products",
    hsnCode: "10063090",
    image: "/images/products/rice_seeraga_samba.jpg",
    specs: "Fine Short Grain | Rich Traditional Aroma | Aged",
    origin: "Thanjavur, Tamil Nadu, India"
  },

  {
    id: "toor-dal",
    name: "Toor Dal",
    category: "Pulses & Dals",
    categorySlug: "pulses-and-dals",
    hsnCode: "07136000",
    image: "/images/products/pulse_toor_dal.jpg",
    specs: "Fatka / Oily / Desi Unpolished | Sortex Cleaned",
    origin: "Maharashtra & Gujarat, India"
  },

  {
    id: "yellow-moong-dal",
    name: "Yellow Moong Dal",
    category: "Pulses & Dals",
    categorySlug: "pulses-and-dals",
    hsnCode: "07133100",
    image: "/images/products/pulse_moong_dal.jpg",
    specs: "Dehulled Split | Bright Yellow | 99.5% Purity",
    origin: "Rajasthan & Madhya Pradesh, India"
  },

  {
    id: "urad-dal",
    name: "Urad Dal",
    category: "Pulses & Dals",
    categorySlug: "pulses-and-dals",
    hsnCode: "07133100",
    image: "/images/products/pulse_urad_dal.jpg",
    specs: "White Gota / Split with Skin | Premium Grade",
    origin: "Andhra Pradesh & Myanmar Corridor"
  },

  {
    id: "green-moong-whole",
    name: "Green Moong Whole",
    category: "Pulses & Dals",
    categorySlug: "pulses-and-dals",
    hsnCode: "07133100",
    image: "/images/products/pulse_green_moong.jpg",
    specs: "Bold Machine Cleaned | High Germination",
    origin: "Maharashtra & Karnataka, India"
  },

  {
    id: "chana-dal",
    name: "Chana Dal",
    category: "Pulses & Dals",
    categorySlug: "pulses-and-dals",
    hsnCode: "07132000",
    image: "/images/products/pulse_chana_dal.jpg",
    specs: "Machine Cleaned | Sweet Taste | Low Moisture",
    origin: "Madhya Pradesh, India"
  },

  {
    id: "alleppey-turmeric",
    name: "Alleppey Turmeric Fingers",
    category: "Spices & Condiments",
    categorySlug: "spices-and-condiments",
    hsnCode: "09103020",
    image: "/images/products/turmeric.jpg",
    specs: "Curcumin Content ≥ 5.0% | Sun-Dried Whole",
    origin: "Kerala & Tamil Nadu, India"
  },

  {
    id: "green-cardamom",
    name: "Green Cardamom",
    category: "Spices & Condiments",
    categorySlug: "spices-and-condiments",
    hsnCode: "09083110",
    image: "/images/products/cardamom.jpg",
    specs: "7mm - 8mm Extra Bold | Deep Green | Oil: 8%+",
    origin: "Idukki, Kerala, India"
  },

  {
    id: "tellicherry-black-pepper",
    name: "Tellicherry Black Pepper",
    category: "Spices & Condiments",
    categorySlug: "spices-and-condiments",
    hsnCode: "09041110",
    image: "/images/products/black_pepper.jpg",
    specs: "GL 550g/L - 570g/L | High Piperine | Sortex Cleaned",
    origin: "Malabar Coast, Kerala, India"
  },

  {
    id: "guntur-red-chillies",
    name: "Guntur Red Chillies",
    category: "Spices & Condiments",
    categorySlug: "spices-and-condiments",
    hsnCode: "09042110",
    image: "/images/products/red_chillies.jpg",
    specs: "Stemless & With Stem | Heat: 60,000 - 80,000 SHU",
    origin: "Guntur, Andhra Pradesh, India"
  },

  {
    id: "cumin-seeds",
    name: "Cumin Seeds",
    category: "Spices & Condiments",
    categorySlug: "spices-and-condiments",
    hsnCode: "09093129",
    image: "/images/products/spice_cumin.jpg",
    specs: "Singapore / Europe 99% Sortex Quality | High Volatile Oil",
    origin: "Gujarat & Rajasthan, India"
  },

  {
    id: "coriander-seeds",
    name: "Coriander Seeds",
    category: "Spices & Condiments",
    categorySlug: "spices-and-condiments",
    hsnCode: "09092190",
    image: "/images/products/spice_coriander.jpg",
    specs: "Eagle & Scooter Grades | Greenish-Golden | Cleaned",
    origin: "Madhya Pradesh & Rajasthan, India"
  },

  {
    id: "whole-cloves",
    name: "Whole Cloves",
    category: "Spices & Condiments",
    categorySlug: "spices-and-condiments",
    hsnCode: "09071000",
    image: "/images/products/spice_cloves.jpg",
    specs: "Lal Pari Quality | High Eugenol | Hand Picked",
    origin: "Tamil Nadu & Kerala, India"
  },

  {
    id: "milling-wheat-grains",
    name: "Milling Wheat Grains",
    category: "Agricultural Grains",
    categorySlug: "agricultural-grains",
    hsnCode: "10019910",
    image: "/images/products/milling_wheat.jpg",
    specs: "Protein: 11.5% - 13.5% | Moisture < 12%",
    origin: "Madhya Pradesh & Punjab, India"
  },

  {
    id: "finger-millet-ragi",
    name: "Finger Millet (Ragi)",
    category: "Millets & Superfoods",
    categorySlug: "millets-and-superfoods",
    hsnCode: "10082100",
    image: "/images/products/millet_ragi.jpg",
    specs: "Machine Cleaned | Rich in Calcium | 100% Gluten Free",
    origin: "Karnataka & Tamil Nadu, India"
  },

  {
    id: "pearl-millet-bajra",
    name: "Pearl Millet (Bajra)",
    category: "Millets & Superfoods",
    categorySlug: "millets-and-superfoods",
    hsnCode: "10082100",
    image: "/images/products/millet_bajra.jpg",
    specs: "Dryland Harvested | High Iron | Export Cleaned",
    origin: "Rajasthan & Gujarat, India"
  },

  {
    id: "sorghum-jowar",
    name: "Sorghum (Jowar)",
    category: "Millets & Superfoods",
    categorySlug: "millets-and-superfoods",
    hsnCode: "10079000",
    image: "/images/products/millet_jowar.jpg",
    specs: "Plump White Grains | Low Moisture | Dehulled",
    origin: "Maharashtra & Karnataka, India"
  },

  {
    id: "foxtail-millet",
    name: "Foxtail Millet",
    category: "Millets & Superfoods",
    categorySlug: "millets-and-superfoods",
    hsnCode: "10082900",
    image: "/images/products/millet_foxtail.jpg",
    specs: "Dehulled Golden Grain | High Dietary Fiber",
    origin: "Andhra Pradesh & Tamil Nadu, India"
  },
  {
    id: "little-millet-samai",
    name: "Little Millet (Samai)",
    category: "Millets & Superfoods",
    categorySlug: "millets-and-superfoods",
    hsnCode: "10082990",
    image: "/images/products/millet_little.jpg",
    specs: "Dehulled Sortex Cleaned | 99% Purity | Gluten-Free",
    origin: "Tamil Nadu & Karnataka, India"
  },
  {
    id: "kodo-millet-varagu",
    name: "Kodo Millet (Varagu)",
    category: "Millets & Superfoods",
    categorySlug: "millets-and-superfoods",
    hsnCode: "10082990",
    image: "/images/products/millet_kodo.jpg",
    specs: "High Fiber | Dehulled & Machine Cleaned | Moisture < 11%",
    origin: "Tamil Nadu & Madhya Pradesh, India"
  },
  {
    id: "barnyard-millet-kuthiraivali",
    name: "Barnyard Millet (Kuthiraivali)",
    category: "Millets & Superfoods",
    categorySlug: "millets-and-superfoods",
    hsnCode: "10082990",
    image: "/images/products/millet_barnyard.jpg",
    specs: "Low Carbohydrate | Rich in Iron & Fiber | Sortex",
    origin: "Tamil Nadu & Uttarakhand, India"
  },

  {
    id: "fresh-banana-leaves",
    name: "Fresh Banana Leaves",
    category: "Banana Leaves & Eco",
    categorySlug: "banana-leaves-and-eco",
    hsnCode: "14049090",
    image: "/images/products/leaf_banana_fresh.jpg",
    specs: "Natural Green | Unblemished | Daily Air Shipments",
    origin: "Tamil Nadu River Basins, India"
  },

  {
    id: "frozen-sweet-corn",
    name: "Frozen Sweet Corn",
    category: "Frozen Foods",
    categorySlug: "frozen-foods",
    hsnCode: "07104000",
    image: "/images/products/frozen_sweet_corn.jpg",
    specs: "Individually Quick Frozen (-18°C) | Sweet & Crisp",
    origin: "Maharashtra, India"
  },

  {
    id: "frozen-green-peas",
    name: "Frozen Green Peas",
    category: "Frozen Foods",
    categorySlug: "frozen-foods",
    hsnCode: "07102100",
    image: "/images/products/frozen_green_peas.jpg",
    specs: "Tender Sweet Peas | Uniform Calibration | Grade A",
    origin: "Punjab & UP, India"
  },

  {
    id: "frozen-malabar-parotta",
    name: "Frozen Malabar Parotta",
    category: "Frozen Foods",
    categorySlug: "frozen-foods",
    hsnCode: "19059090",
    image: "/images/products/frozen_malabar_parotta.jpg",
    specs: "Multi-Layered Hand-Tossed | Pre-Cooked | -18°C Cold Chain",
    origin: "Kerala, India"
  },

  {
    id: "rte-seer-fish-curry",
    name: "Seer Fish Curry",
    category: "Ready-to-Eat & Retort Curries",
    categorySlug: "ready-to-eat-curries",
    hsnCode: "21069099",
    image: "/images/products/retort_curry_seer_fish.jpg",
    specs: "Authentic Coconut Tamarind Gravy | 18-24M Ambient Shelf Life",
    origin: "Coastal Tamil Nadu & Kerala, India"
  },

  {
    id: "rte-butter-chicken",
    name: "Butter Chicken",
    category: "Ready-to-Eat & Retort Curries",
    categorySlug: "ready-to-eat-curries",
    hsnCode: "21069099",
    image: "/images/products/retort_curry_butter_chicken.jpg",
    specs: "Rich Cashew Tomato Gravy | Tender Boneless Chunks | Halal",
    origin: "Certified Food Processing Facility"
  },

  {
    id: "rte-kerala-beef-fry",
    name: "Kerala Beef Fry",
    category: "Ready-to-Eat & Retort Curries",
    categorySlug: "ready-to-eat-curries",
    hsnCode: "21069099",
    image: "/images/products/retort_kerala_beef_fry.jpg",
    specs: "Slow Roasted Coconut & Black Pepper Beef | Traditional Recipe",
    origin: "Kerala, India"
  },

  {
    id: "rtc-dosa-batter-mix",
    name: "Dosa Batter Mix",
    category: "Ready-to-Cook Mixes",
    categorySlug: "ready-to-cook-mixes",
    hsnCode: "19021900",
    image: "/images/products/rtc_dosa_batter_mix.jpg",
    specs: "Sortex Rice & Urad Dal Blend | Fermentation Ready | 12M Shelf Life",
    origin: "Tamil Nadu, India"
  },

  {
    id: "rtc-biryani-paste-arcot",
    name: "Biryani Paste",
    category: "Ready-to-Cook Mixes",
    categorySlug: "ready-to-cook-mixes",
    hsnCode: "21039090",
    image: "/images/products/rtc_biryani_paste.jpg",
    specs: "Concentrated Biryani Gravy Paste | No Added MSG / Artificial Colors",
    origin: "Tamil Nadu, India"
  },

  {
    id: "val-traditional-ghee",
    name: "Desi Cow Ghee",
    category: "Value-Added Produce",
    categorySlug: "value-added-produce",
    hsnCode: "04059020",
    image: "/images/products/traditional_ghee.jpg",
    specs: "Granular Golden Texture | 99.7% Milk Fat | Litho Tins & Jars",
    origin: "Tamil Nadu & Gujarat, India"
  },

  {
    id: "val-virgin-coconut-oil",
    name: "Virgin Coconut Oil",
    category: "Value-Added Produce",
    categorySlug: "value-added-produce",
    hsnCode: "15131100",
    image: "/images/products/virgin_coconut_oil.jpg",
    specs: "Unrefined | Cold Extracted | Organic Certified | Zero Cholesterol",
    origin: "Pollachi, Tamil Nadu, India"
  },

  {
    id: "val-wild-forest-honey",
    name: "Wild Forest Honey",
    category: "Value-Added Produce",
    categorySlug: "value-added-produce",
    hsnCode: "04090000",
    image: "/images/products/wild_forest_honey.jpg",
    specs: "Unpasteurized Raw Forest Nectar | Antibiotic Free | Export Grade",
    origin: "Western Ghats, India"
  },

  {
    id: "val-mango-pulp",
    name: "Mango Pulp",
    category: "Value-Added Produce",
    categorySlug: "value-added-produce",
    hsnCode: "20079910",
    image: "/images/products/mango_pulp_export.jpg",
    specs: "16°-24° Brix Pure Fruit Puree | Aseptic Cans & Drums",
    origin: "Ratnagiri & Gujarat, India"
  },

  {
    id: "val-cashew-kernels",
    name: "Cashew Kernels",
    category: "Value-Added Produce",
    categorySlug: "value-added-produce",
    hsnCode: "08013210",
    image: "/images/products/cashew_kernels.jpg",
    specs: "Whole White Kernels | Nitrogen Vacuum Packed | Zero Blemish",
    origin: "Panruti & Goa, India"
  },

  {
    id: "snack-kerala-banana-chips",
    name: "Banana Chips",
    category: "Traditional & Healthy Snacks",
    categorySlug: "traditional-snacks",
    hsnCode: "20089999",
    image: "/images/products/snack_banana_chips.jpg",
    specs: "Nendran Banana Slices | Pure Coconut Oil Fried | Vacuum Sealed",
    origin: "Kerala, India"
  },

  {
    id: "snack-madras-mixture",
    name: "Madras Mixture",
    category: "Traditional & Healthy Snacks",
    categorySlug: "traditional-snacks",
    hsnCode: "21069099",
    image: "/images/products/snack_madras_mixture.jpg",
    specs: "Omapodi, Roasted Peanuts, Curry Leaves & Boondi | Crunchy",
    origin: "Tamil Nadu, India"
  },

  {
    id: "snack-kai-murukku",
    name: "Kai Murukku",
    category: "Traditional & Healthy Snacks",
    categorySlug: "traditional-snacks",
    hsnCode: "19059090",
    image: "/images/products/snack_kai_murukku.jpg",
    specs: "Hand-Twisted Rice & Butter Snack | Festival Quality",
    origin: "Tamil Nadu, India"
  },

  {
    id: "snack-roasted-makhana",
    name: "Roasted Makhana",
    category: "Traditional & Healthy Snacks",
    categorySlug: "traditional-snacks",
    hsnCode: "19041090",
    image: "/images/products/snack_roasted_makhana.jpg",
    specs: "High Protein | Gluten-Free | Low Oil Roasted Snack",
    origin: "Bihar & Madhya Pradesh, India"
  },

  {
    id: "snack-peanut-chikki",
    name: "Peanut Chikki",
    category: "Traditional & Healthy Snacks",
    categorySlug: "traditional-snacks",
    hsnCode: "17049020",
    image: "/images/products/snack_peanut_chikki.jpg",
    specs: "Crushed Groundnuts & Organic Jaggery | Pure Sweet Crunch",
    origin: "Kovilpatti, Tamil Nadu, India"
  },

  {
    id: "frozen-samosas",
    name: "Frozen Samosas",
    category: "Frozen Foods",
    categorySlug: "frozen-foods",
    hsnCode: "19059090",
    image: "/images/products/frozen_samosas.jpg",
    specs: "Spiced Potato & Pea Filling | Ready to Fry | HORECA",
    origin: "FSSAI / Halal / BRC Certified Facility"
  },

  {
    id: "frozen-paneer-cubes",
    name: "Frozen Paneer Cubes",
    category: "Frozen Foods",
    categorySlug: "frozen-foods",
    hsnCode: "04061000",
    image: "/images/products/frozen_paneer.jpg",
    specs: "Individually Quick Frozen (-18°C) | 100% Pure Cow Milk | Soft & Spongy",
    origin: "Punjab & Haryana, India"
  },

  {
    id: "frozen-spring-rolls",
    name: "Frozen Spring Rolls",
    category: "Frozen Foods",
    categorySlug: "frozen-foods",
    hsnCode: "19049000",
    image: "/images/products/frozen_spring_rolls.jpg",
    specs: "Ready to Fry / Air-Fry | Crispy Pastry Crust | Indo-Chinese Veg Filling",
    origin: "Certified Export Kitchen, India"
  },

  {
    id: "frozen-aloo-tikki",
    name: "Frozen Aloo Tikki",
    category: "Frozen Foods",
    categorySlug: "frozen-foods",
    hsnCode: "20041000",
    image: "/images/products/frozen_aloo_tikki.jpg",
    specs: "Crispy Golden Coating | Traditional Indian Spices | 0 Trans Fat",
    origin: "Delhi NCR & Gujarat, India"
  },

  {
    id: "frozen-bhatura",
    name: "Frozen Bhatura",
    category: "Frozen Foods",
    categorySlug: "frozen-foods",
    hsnCode: "19059090",
    image: "/images/products/frozen_bhatura.jpg",
    specs: "Pre-formed Leavened Dough | Ready to Puff | Authentic Recipe",
    origin: "Punjab Basin, India"
  },

  {
    id: "iqf-alphonso-mango-chunks",
    name: "Frozen Mango Chunks",
    category: "Frozen Fruits",
    categorySlug: "frozen-fruits",
    hsnCode: "08119010",
    image: "/images/products/iqf_mango_chunks.jpg",
    specs: "10x10mm / 15x15mm Dices | 100% Ratnagiri Alphonso | Sweet & Aromatic | -18°C",
    origin: "Konkan Belt, Maharashtra, India"
  },

  {
    id: "iqf-strawberry-whole",
    name: "Frozen Strawberries",
    category: "Frozen Fruits",
    categorySlug: "frozen-fruits",
    hsnCode: "08111000",
    image: "/images/products/iqf_strawberries.jpg",
    specs: "Blast Frozen Sweet Crimson Berries | Calibrated 25-35mm | Grade A",
    origin: "Mahabaleshwar, Maharashtra, India"
  },

  {
    id: "iqf-pomegranate-arils",
    name: "Frozen Pomegranate Arils",
    category: "Frozen Fruits",
    categorySlug: "frozen-fruits",
    hsnCode: "08119090",
    image: "/images/products/iqf_pomegranate_arils.jpg",
    specs: "Bhagwa Variety | Juicy Deep Red Seeds | Blemishes < 1% | Ready to Blend",
    origin: "Solapur, Maharashtra, India"
  },

  {
    id: "iqf-papaya-dices",
    name: "Frozen Papaya Chunks",
    category: "Frozen Fruits",
    categorySlug: "frozen-fruits",
    hsnCode: "08119090",
    image: "/images/products/iqf_papaya_chunks.jpg",
    specs: "Red Lady Taiwan Variety | Sweet Flesh | 15x15mm Cuts | No Added Sugar",
    origin: "Andhra Pradesh, India"
  },

  {
    id: "bio-areca-palm-plates-10inch",
    name: "Areca Palm Round Plates",
    category: "Bio Disposables",
    categorySlug: "bio-disposables",
    hsnCode: "14049090",
    image: "/images/products/bio_areca_round_plates.jpg",
    specs: "100% Naturally Fallen Areca Sheath | Microwave & Oven Safe | Leakproof",
    origin: "Shimoga, Karnataka & Tamil Nadu, India"
  },

  {
    id: "bio-areca-palm-compartment-trays",
    name: "Areca Compartment Trays",
    category: "Bio Disposables",
    categorySlug: "bio-disposables",
    hsnCode: "14049090",
    image: "/images/products/bio_areca_compartment_trays.jpg",
    specs: "Heavy-Duty Catering Strength | Oil & Heat Resistant | Backyard Compostable",
    origin: "Western Ghats Belt, India"
  },

  {
    id: "bio-areca-palm-bowls",
    name: "Areca Palm Bowls",
    category: "Bio Disposables",
    categorySlug: "bio-disposables",
    hsnCode: "14049090",
    image: "/images/products/bio_areca_bowls.jpg",
    specs: "Chemical-Free Heat Pressed | Zero Plastic Coating | Liquid Safe",
    origin: "Karnataka & Kerala, India"
  },

  {
    id: "bio-bagasse-clamshell-boxes",
    name: "Bagasse Clamshell Boxes",
    category: "Bio Disposables",
    categorySlug: "bio-disposables",
    hsnCode: "48237090",
    image: "/images/products/bio_bagasse_clamshell.jpg",
    specs: "Upcycled Sugarcane Fiber | 6\"x6\" & 9\"x9\" | Hinged Lid | 100% Biodegradable",
    origin: "Maharashtra & Tamil Nadu, India"
  }
];
