export const company = {
  name: "SAM Exim",
  tagline: "YOUR TRUSTED PARTNER IN GLOBAL FOOD IMPORT & EXPORT",
  intro:
    "At SAM Exim, we bring the authentic flavors of India to the global stage. As one of India’s leading exporters of Agriculture and Food Products, we are committed to quality, sustainability, and customer satisfaction.",
  aboutText:
    "At SAM Exim, there’s a passion for bringing the authentic flavors of India to kitchens around the world. As one of the leading spice exporters in India, a steadfast commitment to quality, sustainability, and customer satisfaction has earned a trusted name in the global market. Specializing in sourcing, processing, and exporting premium Indian spices, every product meets the diverse culinary needs of clients worldwide. With a focus on freshness and ethical practices, the rich heritage of Indian spices is delivered with exceptional care to customers across the globe.",
  email: "info@samexim.in",
  phones: ["+91 99243 98111", "+91 73834 11592"],
  phone: "+91 99243 98111 | +9173834 11592",
  address: "GF-8, Shayaan Homes, In Afrin Park, Bh. Canal, Fatehwadi, Ahmedabad-380055, Gujarat, India",
  logo: "/images/logo.png",
  whatsappUrl: "https://wa.me/919924398111",
  socials: {
    facebook: "https://www.facebook.com/sameximimportexportacademy/reels/",
    youtube: "https://www.youtube.com/@Sameximacademy",
    instagram: "https://www.instagram.com/samexim_academy/",
  },
};

export type Category = {
  slug: string;
  name: string;
  image: string;
  blurb: string;
};

export const categories: Category[] = [
  {
    slug: "natural-sweeteners",
    name: "Natural Sweeteners",
    image: "/images/sugar-1.jpg",
    blurb: "Jaggery, sugar and natural sweetening ingredients.",
  },
  {
    slug: "whole-spices",
    name: "Whole Spices",
    image: "/images/Whole-Spices.jpg",
    blurb: "Sun-dried, hand-sorted whole spices with full aroma retention.",
  },
  {
    slug: "seeds",
    name: "Seeds",
    image: "/images/Seeds.jpg",
    blurb: "Cumin, mustard, fennel, sesame and more, machine cleaned.",
  },
  {
    slug: "herbs",
    name: "Herbs",
    image: "/images/Herbs.jpg",
    blurb: "Shade-dried herbs and leaves that keep their green colour.",
  },
  {
    slug: "powder-spices",
    name: "Powder Spices",
    image: "/images/Powder-Spices.jpg",
    blurb: "Cold-ground powders milled to consistent mesh sizes.",
  },
  {
    slug: "dry-fruit",
    name: "Dry Fruits",
    image: "/images/dry-fruit.jpg",
    blurb: "Nuts, berries and dried slices in retail or bulk packing.",
  },
  {
    slug: "dates",
    name: "Dates",
    image: "/images/dates.jpg",
    blurb: "Premium table and industrial grade dates across varieties.",
  },
  {
    slug: "grains-pulses",
    name: "Grains/Pulses",
    image: "/images/Pulses.jpg",
    blurb: "Rice, lentils and pulses sorted to export specification.",
  },
  {
    slug: "fresh-fruits",
    name: "Fresh Fruits",
    image: "/images/fruits.jpg",
    blurb: "Seasonal Indian fruits shipped with cold-chain care.",
  },
  {
    slug: "fresh-vegetables",
    name: "Fresh Vegetables",
    image: "/images/vegetables.jpg",
    blurb: "Onion, potato, okra and more, graded and packed fresh.",
  },
  {
    slug: "solar-dehydrated-products",
    name: "Solar Dehydrated Products",
    image:
      "/images/Dehydrated-Vegetable-Flakes.jpg",
    blurb: "Solar dehydrated flakes, powders and granules.",
  },
  {
    slug: "animalbirds-feeds",
    name: "Animal & Birds Feeds",
    image: "/images/Frame-1948755431.jpg",
    blurb: "High nutrition feeds for livestock, pets and birds.",
  },
];

export type Product = {
  slug: string;
  name: string;
  image: string;
  category: "whole-spices" | "dates" | "dry-fruit" | "seeds" | string;
};

export const products: Product[] = [
  // Whole Spices & Seeds (Trending Spices Tab)
  {
    slug: "asafoetida",
    name: "Asafoetida",
    category: "whole-spices",
    image:
      "/images/25_Asafoetida_1-255x300.jpg",
  },
  {
    slug: "tamarind",
    name: "Tamarind",
    category: "whole-spices",
    image:
      "/images/24_Tamarind_2-300x300.jpg",
  },
  {
    slug: "kokum",
    name: "Kokum",
    category: "whole-spices",
    image:
      "/images/814-OTZACwL._UF8941000_QL80_-300x300.jpg",
  },
  {
    slug: "carom-seeds-ajwain",
    name: "Carom Seeds (Ajwain)",
    category: "whole-spices",
    image:
      "/images/22_Carom-Seeds_2-1-300x199.png",
  },
  {
    slug: "dill-seeds",
    name: "Dill Seeds",
    category: "whole-spices",
    image:
      "/images/21_Dill-Seeds_1-300x253.webp",
  },
  {
    slug: "dried-ginger",
    name: "Dried Ginger",
    category: "whole-spices",
    image:
      "/images/20_Dried-Ginger_2-300x200.jpg",
  },
  {
    slug: "whole-turmeric",
    name: "Whole Turmeric",
    category: "whole-spices",
    image:
      "/images/19_Turmeric_2-300x300.jpg",
  },
  {
    slug: "dried-red-chilies",
    name: "Dried Red Chilies",
    category: "whole-spices",
    image:
      "/images/18_Red-Chilli_1-300x300.webp",
  },

  // Dates Tab
  {
    slug: "rubbi",
    name: "Rubbi Dates",
    category: "dates",
    image:
      "/images/19_Rabbi-Dates_2-300x300.jpg",
  },
  {
    slug: "omani",
    name: "Omani Dates",
    category: "dates",
    image:
      "/images/18_Omani-Dates_2-300x200.webp",
  },
  {
    slug: "dry-dates",
    name: "Dry Dates",
    category: "dates",
    image:
      "/images/17_Dry-Dates_2-300x224.jpg",
  },
  {
    slug: "dayri",
    name: "Dayri Dates",
    category: "dates",
    image: "/images/16_Dayri_2-300x188.webp",
  },
  {
    slug: "thoory",
    name: "Thoory Dates",
    category: "dates",
    image:
      "/images/15_Thoory-Thuri_1-300x300.webp",
  },
  {
    slug: "khadrawy",
    name: "Khadrawy Dates",
    category: "dates",
    image: "/images/14_Khadrawy_2-300x175.jpg",
  },
  {
    slug: "halawi",
    name: "Halawi Dates",
    category: "dates",
    image: "/images/13_Halawi_2-300x157.jpg",
  },
  {
    slug: "deglet-noor",
    name: "Deglet Noor Dates",
    category: "dates",
    image:
      "/images/12_Deglet-Noor-Dates_1-300x300.jpg",
  },
  {
    slug: "khudri",
    name: "Khudri Dates",
    category: "dates",
    image: "/images/11_Khudri_2-300x300.jpg",
  },
  {
    slug: "fard",
    name: "Fard Dates",
    category: "dates",
    image: "/images/10_Fard_2-300x300.jpg",
  },

  // Dry Fruits Tab
  {
    slug: "pecan-nuts",
    name: "Pecan Nuts",
    category: "dry-fruit",
    image:
      "/images/19_Pecan-Nuts_2-300x300.jpg",
  },
  {
    slug: "prunes",
    name: "Prunes",
    category: "dry-fruit",
    image: "/images/18_Prunes_3-300x200.webp",
  },
  {
    slug: "hazelnuts",
    name: "Hazelnuts",
    category: "dry-fruit",
    image:
      "/images/17_Hazelnuts_1-300x157.webp",
  },
  {
    slug: "fox-nuts",
    name: "Fox Nuts",
    category: "dry-fruit",
    image:
      "/images/16_Fox-Nuts_3-1-300x300.webp",
  },
  {
    slug: "dried-cranberries",
    name: "Dried Cranberries",
    category: "dry-fruit",
    image:
      "/images/15_Dried-Cranberries_3-300x189.jpg",
  },
  {
    slug: "dried-coconut",
    name: "Dried Coconut",
    category: "dry-fruit",
    image:
      "/images/14_Dried-coconut_2-300x300.jpg",
  },
  {
    slug: "dried-papaya-slices",
    name: "Dried Papaya Slices",
    category: "dry-fruit",
    image:
      "/images/13_Dried-papaya_1-300x225.jpg",
  },
  {
    slug: "dried-mango-slices",
    name: "Dried Mango Slices",
    category: "dry-fruit",
    image:
      "/images/12_Dried-Mango-Slices_1-300x300.jpg",
  },
  {
    slug: "dried-cherries",
    name: "Dried Cherries",
    category: "dry-fruit",
    image:
      "/images/11_Dried-Cherries_1-300x200.webp",
  },
  {
    slug: "dried-blueberries",
    name: "Dried Blueberries",
    category: "dry-fruit",
    image:
      "/images/10_Dried-Blueberries_2-1-300x300.webp",
  },

  // Herbs
  {
    slug: "basil",
    name: "Basil",
    category: "herbs",
    image: "/images/2_Basil_1-300x200.webp",
  },
  {
    slug: "lemongrass",
    name: "Lemongrass",
    category: "herbs",
    image: "/images/6_Lemongrass_1-300x300.webp",
  },
  {
    slug: "mint",
    name: "Mint",
    category: "herbs",
    image: "/images/3_Mint_2.jpeg",
  },
  {
    slug: "oregano",
    name: "Oregano",
    category: "herbs",
    image: "/images/1_Oregano_1-300x168.webp",
  },
  {
    slug: "parsley",
    name: "Parsley",
    category: "herbs",
    image: "/images/4_Parsley_3-300x300.jpg",
  },
  {
    slug: "rosemary",
    name: "Rosemary",
    category: "herbs",
    image: "/images/5_Rosemary_3-300x200.jpg",
  },
  {
    slug: "thyme",
    name: "Thyme",
    category: "herbs",
    image: "/images/7_Thyme_1-300x200.webp",
  },

  // Powder Spices
  {
    slug: "asafoetida-powder",
    name: "Asafoetida Powder",
    category: "powder-spices",
    image: "/images/9_Asafoetida-Powder_3-300x271.webp",
  },
  {
    slug: "black-pepper-powder",
    name: "Black Pepper Powder",
    category: "powder-spices",
    image: "/images/image-3230-5-1-300x201.jpg",
  },
  {
    slug: "cardamom-powder",
    name: "Cardamom Powder",
    category: "powder-spices",
    image: "/images/13_Cardamom-Powder_1-300x200.jpg",
  },
  {
    slug: "cinnamon-powder",
    name: "Cinnamon Powder",
    category: "powder-spices",
    image: "/images/12_Cinnamon-Powder_2-300x300.jpg",
  },
  {
    slug: "clove-powder",
    name: "Clove Powder",
    category: "powder-spices",
    image: "/images/11_Clove-Powder_2-300x292.jpg",
  },
  {
    slug: "coriander-powder",
    name: "Coriander Powder",
    category: "powder-spices",
    image: "/images/image-3230-3-1-300x201.jpg",
  },
  {
    slug: "cumin-powder",
    name: "Cumin Powder",
    category: "powder-spices",
    image: "/images/image-3230-4-1-300x201.jpg",
  },
  {
    slug: "dry-mango-powder",
    name: "Dry Mango Powder",
    category: "powder-spices",
    image: "/images/image-3230-6-1-300x201.jpg",
  },
  {
    slug: "fennel-powder",
    name: "Fennel Powder",
    category: "powder-spices",
    image: "/images/7_Fennel-Powder_2-1-300x224.webp",
  },
  {
    slug: "fenugreek-powder",
    name: "Fenugreek Powder",
    category: "powder-spices",
    image: "/images/8_Fenugreek-Powder_2-300x300.webp",
  },
  {
    slug: "moringa-powder",
    name: "Moringa Powder",
    category: "powder-spices",
    image: "/images/15_Moringa-Powder_1-300x169.webp",
  },
  {
    slug: "mustard-powder",
    name: "Mustard Powder",
    category: "powder-spices",
    image: "/images/10_Mustard-Powder_2.jpeg",
  },
  {
    slug: "nutmeg-powder",
    name: "Nutmeg Powder",
    category: "powder-spices",
    image: "/images/14_Nutmeg-Powder_3-300x150.jpg",
  },
  {
    slug: "red-chili-powder",
    name: "Red Chili Powder",
    category: "powder-spices",
    image: "/images/image-3230-2-1-300x201.jpg",
  },
  {
    slug: "turmeric-powder",
    name: "Turmeric Powder",
    category: "powder-spices",
    image: "/images/image-3230-1-300x201.jpg",
  },

  // Seeds
  {
    slug: "basil-seeds",
    name: "Basil Seeds",
    category: "seeds",
    image: "/images/9_Basil-Seeds_1.jpeg",
  },
  {
    slug: "black-sesame-seeds",
    name: "Black Sesame Seeds",
    category: "seeds",
    image: "/images/8_Black-Sesame-Seeds_2-300x300.webp",
  },
  {
    slug: "chia-seeds",
    name: "Chia Seeds",
    category: "seeds",
    image: "/images/3_Chia-Seeds_1-300x300.jpg",
  },
  {
    slug: "flex-seeds",
    name: "Flex Seeds",
    category: "seeds",
    image: "/images/4_Flex-Seeds_1.jpeg",
  },
  {
    slug: "halim-seeds",
    name: "Halim Seeds",
    category: "seeds",
    image: "/images/10_Halim-Seeds_1.jpeg",
  },
  {
    slug: "nigella-seeds-kalonji",
    name: "Nigella Seeds (Kalonji)",
    category: "seeds",
    image: "/images/6_Kalonji_1-300x168.webp",
  },
  {
    slug: "psyllium-seeds",
    name: "Psyllium Seeds",
    category: "seeds",
    image: "/images/12_Psyllium-Seeds_2.jpeg",
  },
  {
    slug: "pumpkin-seeds",
    name: "Pumpkin Seeds",
    category: "seeds",
    image: "/images/1_Pumpkin-Seeds_3.jpeg",
  },
  {
    slug: "quinoa-seeds",
    name: "Quinoa Seeds",
    category: "seeds",
    image: "/images/11_Quinoa-Seeds_3.jpeg",
  },
  {
    slug: "sunflower-seeds",
    name: "Sunflower Seeds",
    category: "seeds",
    image: "/images/2_Sunflower-Seeds_1.jpeg",
  },
  {
    slug: "watermelon-seeds",
    name: "Watermelon Seeds",
    category: "seeds",
    image: "/images/5_Watermelon-Seeds_2.jpeg",
  },
  {
    slug: "white-sesame-seeds",
    name: "White Sesame Seeds",
    category: "seeds",
    image: "/images/7_White-Sesame-Seeds_1-1-300x300.jpg",
  },

  // Natural Sweeteners
  {
    slug: "coconut-sugar",
    name: "Coconut Sugar",
    category: "natural-sweeteners",
    image: "/images/4_Coconut-Sugar_3-300x300.jpg",
  },
  {
    slug: "date-syrup",
    name: "Date Syrup",
    category: "natural-sweeteners",
    image: "/images/6_Date-Sugar_1-200x300.jpg",
  },
  {
    slug: "honey",
    name: "Honey",
    category: "natural-sweeteners",
    image: "/images/2_Honey_2-300x300.webp",
  },
  {
    slug: "jaggery",
    name: "Jaggery",
    category: "natural-sweeteners",
    image: "/images/1_Jaggery_1-300x200.webp",
  },
  {
    slug: "maple-syrup",
    name: "Maple Syrup",
    category: "natural-sweeteners",
    image: "/images/7_Maple-Syrup_1-300x207.jpeg",
  },
  {
    slug: "palm-sugar",
    name: "Palm Sugar",
    category: "natural-sweeteners",
    image: "/images/5_Palm-Sugar_2-300x200.jpg",
  },
  {
    slug: "stevia",
    name: "Stevia",
    category: "natural-sweeteners",
    image: "/images/3_Stevia_2.jpeg",
  },
  {
    slug: "sugarcane",
    name: "Sugarcane",
    category: "natural-sweeteners",
    image: "/images/8_Sugarcane_3-300x200.jpg",
  },

  // Fresh Fruits
  {
    slug: "apple",
    name: "Apple",
    category: "fresh-fruits",
    image: "/images/1_Apple_1-300x300.jpg",
  },
  {
    slug: "apricots",
    name: "Apricots",
    category: "fresh-fruits",
    image: "/images/11_Apricots_3.jpeg",
  },
  {
    slug: "banana",
    name: "Banana",
    category: "fresh-fruits",
    image: "/images/2_Banana_2-300x289.jpg",
  },
  {
    slug: "cherry",
    name: "Cherry",
    category: "fresh-fruits",
    image: "/images/12_Cherry_2-300x300.webp",
  },
  {
    slug: "custard-apple",
    name: "Custard Apple",
    category: "fresh-fruits",
    image: "/images/13_Custard-Apple_1-300x225.jpg",
  },
  {
    slug: "dragon-fruit",
    name: "Dragon Fruit",
    category: "fresh-fruits",
    image: "/images/15_Dragon-Fruit_1-1-300x300.webp",
  },
  {
    slug: "gooseberry",
    name: "Gooseberry",
    category: "fresh-fruits",
    image: "/images/24_Gooseberry_2-300x300.jpg",
  },
  {
    slug: "grapes",
    name: "Grapes",
    category: "fresh-fruits",
    image: "/images/4_Grapes_1-300x168.jpg",
  },
  {
    slug: "guava",
    name: "Guava",
    category: "fresh-fruits",
    image: "/images/10_Guava_2-300x225.jpg",
  },
  {
    slug: "kiwi",
    name: "Kiwi",
    category: "fresh-fruits",
    image: "/images/16_Kiwi_1-1-300x201.webp",
  },
  {
    slug: "lemon",
    name: "Lemon",
    category: "fresh-fruits",
    image: "/images/7_Lemon_2-300x200.webp",
  },
  {
    slug: "lichee",
    name: "Lichee",
    category: "fresh-fruits",
    image: "/images/14_Lichee_1-1-300x168.webp",
  },
  {
    slug: "mango",
    name: "Mango",
    category: "fresh-fruits",
    image: "/images/3_Mango_2-300x200.jpg",
  },
  {
    slug: "mulberry",
    name: "Mulberry",
    category: "fresh-fruits",
    image: "/images/17_Mulberry_2-300x300.jpg",
  },
  {
    slug: "muskmelon",
    name: "Muskmelon",
    category: "fresh-fruits",
    image: "/images/21_Muskmelon_1-300x221.webp",
  },
  {
    slug: "papaya",
    name: "Papaya",
    category: "fresh-fruits",
    image: "/images/9_Papaya_1-300x300.jpg",
  },

  // Fresh Vegetables
  {
    slug: "beetroot",
    name: "Beetroot",
    category: "fresh-vegetables",
    image: "/images/13_Beetroot_1-300x300.jpg",
  },
  {
    slug: "bitter-gourd",
    name: "Bitter Gourd",
    category: "fresh-vegetables",
    image: "/images/7_Bitter-Gourd_1.jpg",
  },
  {
    slug: "bottle-gourd",
    name: "Bottle Gourd",
    category: "fresh-vegetables",
    image: "/images/6_Bottle-Gourd_1-300x300.webp",
  },
  {
    slug: "brinjal",
    name: "Brinjal",
    category: "fresh-vegetables",
    image: "/images/4_Brinjal_2-300x300.jpg",
  },
  {
    slug: "brocoli",
    name: "Broccoli",
    category: "fresh-vegetables",
    image: "/images/17_Broccoli_2-300x200.jpg",
  },
  {
    slug: "cabbage",
    name: "Cabbage",
    category: "fresh-vegetables",
    image: "/images/10_Cabbage_2.jpg",
  },
  {
    slug: "carrot",
    name: "Carrot",
    category: "fresh-vegetables",
    image: "/images/23_Carrot_1-300x234.webp",
  },
  {
    slug: "cauliflower",
    name: "Cauliflower",
    category: "fresh-vegetables",
    image: "/images/11_Cauliflower_1-300x300.png",
  },
  {
    slug: "chickpea",
    name: "Chickpea",
    category: "fresh-vegetables",
    image: "/images/25_Green-Chickpea_1-300x240.jpg",
  },
  {
    slug: "cluster-beans",
    name: "Cluster Beans",
    category: "fresh-vegetables",
    image: "/images/8_Cluster-Beans_3-300x300.webp",
  },
  {
    slug: "corn-maize",
    name: "Corn / Maize",
    category: "fresh-vegetables",
    image: "/images/26_Corn_1-300x225.webp",
  },
  {
    slug: "cucumber",
    name: "Cucumber",
    category: "fresh-vegetables",
    image: "/images/24_Cucumber_2-300x300.jpg",
  },
  {
    slug: "drumstick",
    name: "Drumstick",
    category: "fresh-vegetables",
    image: "/images/20_Drumstick_2-300x300.webp",
  },
  {
    slug: "elephant-foot-yam",
    name: "Elephant Foot Yam",
    category: "fresh-vegetables",
    image: "/images/19_Elephant-foot-yam_1-300x253.jpg",
  },
  {
    slug: "fenugreek-leaves",
    name: "Fenugreek Leaves",
    category: "fresh-vegetables",
    image: "/images/27_Fenugreek-Leaves_2-300x300.webp",
  },
  {
    slug: "garlic",
    name: "Garlic",
    category: "fresh-vegetables",
    image: "/images/22_Garlic_2-300x188.webp",
  },

  // Grains/Pulses
  {
    slug: "barley",
    name: "Barley",
    category: "grains-pulses",
    image: "/images/6_Barley_1.jpeg",
  },
  {
    slug: "bengal-gram",
    name: "Bengal Gram",
    category: "grains-pulses",
    image: "/images/17_Bengal-Gram_1-1-300x300.jpg",
  },
  {
    slug: "black-chickpeas",
    name: "Black Chickpeas",
    category: "grains-pulses",
    image: "/images/15_Black-Chickpeas_2.jpg",
  },
  {
    slug: "black-eyed-beans",
    name: "Black Eyed Beans",
    category: "grains-pulses",
    image: "/images/22_Black-Eyed-Beans_1-300x300.jpg",
  },
  {
    slug: "black-gram",
    name: "Black Gram / Black Lentil",
    category: "grains-pulses",
    image: "/images/7_Black-Gram_2.jpeg",
  },
  {
    slug: "black-kidney-beans",
    name: "Black Kidney Beans",
    category: "grains-pulses",
    image: "/images/10_Black-Kidney-Beans_1.jpeg",
  },
  {
    slug: "dry-peas",
    name: "Dry Peas",
    category: "grains-pulses",
    image: "/images/20_Dry-Peas_1.jpeg",
  },
  {
    slug: "field-beans",
    name: "Field Beans",
    category: "grains-pulses",
    image: "/images/23_Field-Beans_1-300x300.webp",
  },
  {
    slug: "finger-millet",
    name: "Finger Millet",
    category: "grains-pulses",
    image: "/images/5_Finger-Millet_2-1-300x300.jpg",
  },
  {
    slug: "great-millet",
    name: "Great Millet",
    category: "grains-pulses",
    image: "/images/4_Great-Millet_2-1-300x225.jpg",
  },
  {
    slug: "green-gram",
    name: "Green Gram (Whole & Split)",
    category: "grains-pulses",
    image: "/images/19_Green-Gram_1-1-300x300.jpg",
  },
  {
    slug: "horse-gram",
    name: "Horse Gram",
    category: "grains-pulses",
    image: "/images/25_Horse-Gram_3-1-300x300.jpg",
  },
  {
    slug: "maize-corn",
    name: "Maize / Corn",
    category: "grains-pulses",
    image: "/images/18_Maize_2-300x259.jpg",
  },
  {
    slug: "moth-beans",
    name: "Moth Beans",
    category: "grains-pulses",
    image: "/images/image-13-300x200.jpg",
  },
  {
    slug: "oats",
    name: "Oats",
    category: "grains-pulses",
    image: "/images/14_Oats_2.jpeg",
  },
  {
    slug: "pearl-millet",
    name: "Pearl Millet",
    category: "grains-pulses",
    image: "/images/3_Pearl-Millet_2-300x300.jpg",
  },

  // Solar Dehydrated Products
  {
    slug: "solar-dehydrated-apple-slices",
    name: "Solar Dehydrated Apple Slices",
    category: "solar-dehydrated-products",
    image: "/images/12_Dried-Apple-Slices_1-300x200.jpg",
  },
  {
    slug: "solar-dehydrated-banana-chips",
    name: "Solar Dehydrated Banana Chips",
    category: "solar-dehydrated-products",
    image: "/images/10_Dried-Banana-Chips_1.jpeg",
  },
  {
    slug: "solar-dehydrated-basil-leaves",
    name: "Solar Dehydrated Basil Leaves",
    category: "solar-dehydrated-products",
    image: "/images/18_Dried-Basil-Leaves_1-300x225.jpg",
  },
  {
    slug: "solar-dehydrated-carrot",
    name: "Solar Dehydrated Carrot",
    category: "solar-dehydrated-products",
    image: "/images/5_Dried-Carrots_3-300x200.jpg",
  },
  {
    slug: "solar-dehydrated-cauliflower",
    name: "Solar Dehydrated Cauliflower",
    category: "solar-dehydrated-products",
    image: "/images/7_Dried-Cauliflower_3-225x300.jpeg",
  },
  {
    slug: "solar-dehydrated-coriander",
    name: "Solar Dehydrated Coriander",
    category: "solar-dehydrated-products",
    image: "/images/81GVIzBWTGL-300x180.jpg",
  },
  {
    slug: "solar-dehydrated-cumin",
    name: "Solar Dehydrated Cumin",
    category: "solar-dehydrated-products",
    image: "/images/22_Dried-Cumin_1-1-300x222.jpg",
  },
  {
    slug: "solar-dehydrated-curry-leaves",
    name: "Solar Dehydrated Curry Leaves",
    category: "solar-dehydrated-products",
    image: "/images/16_Dried-Curry-Leaves_2-300x200.jpg",
  },
  {
    slug: "solar-dehydrated-garlic",
    name: "Solar Dehydrated Garlic",
    category: "solar-dehydrated-products",
    image: "/images/2_Dried-Garlic_2-300x201.jpg",
  },
  {
    slug: "solar-dehydrated-ginger",
    name: "Solar Dehydrated Ginger Flakes & Powder",
    category: "solar-dehydrated-products",
    image: "/images/3_Dried-Ginger_1-189x300.jpeg",
  },
  {
    slug: "solar-dehydrated-green-chilli",
    name: "Solar Dehydrated Green Chilli",
    category: "solar-dehydrated-products",
    image: "/images/4_Dried-Green-Chilli_2-300x300.jpg",
  },
  {
    slug: "solar-dehydrated-guava-slices",
    name: "Solar Dehydrated Guava Slices",
    category: "solar-dehydrated-products",
    image: "/images/14_Dried-Guava-Slices_3-300x282.jpg",
  },
  {
    slug: "solar-dehydrated-lemongrass",
    name: "Solar Dehydrated Lemongrass",
    category: "solar-dehydrated-products",
    image: "/images/19_Dried-Lemongrass_2-300x288.jpg",
  },
  {
    slug: "solar-dehydrated-mango-slices",
    name: "Solar Dehydrated Mango Slices",
    category: "solar-dehydrated-products",
    image: "/images/9_Dried-Mango-Slices_1-300x260.png",
  },
  {
    slug: "solar-dehydrated-mint-leaves",
    name: "Solar Dehydrated Mint Leaves",
    category: "solar-dehydrated-products",
    image: "/images/15_Dried-Mint-Leaves_1-300x200.jpg",
  },

  // Animal & Birds Feeds
  {
    slug: "alfalfa",
    name: "Alfalfa",
    category: "animalbirds-feeds",
    image: "/images/21_Alfalfa-Lucerne-Grass-Seeds_1-300x300.jpg",
  },
  {
    slug: "aqua-feed-binders",
    name: "Aqua Feed Binders",
    category: "animalbirds-feeds",
    image: "/images/19_Aqua-Feed-Blinders_1-225x300.jpeg",
  },
  {
    slug: "bajra-feed",
    name: "Bajra Feed",
    category: "animalbirds-feeds",
    image: "/images/29_Bajra_2-300x300.jpg",
  },
  {
    slug: "barley-feed",
    name: "Barley Feed",
    category: "animalbirds-feeds",
    image: "/images/20_Barley_3-300x176.jpg",
  },
  {
    slug: "beet-pulp",
    name: "Beet Pulp",
    category: "animalbirds-feeds",
    image: "/images/24_Beet-Pulp_3-300x300.jpg",
  },
  {
    slug: "cottonseed-cake",
    name: "Cottonseed Cake",
    category: "animalbirds-feeds",
    image: "/images/7_Cottonseed-Cake_2-300x300.jpg",
  },
  {
    slug: "ddgs",
    name: "DDGS (Distillers Dried Grains with Solubles)",
    category: "animalbirds-feeds",
    image: "/images/9_DDGS-Distillers-Dried-Grains-with-Solubles_2-300x198.jpg",
  },
  {
    slug: "dorb",
    name: "DORB (De-Oiled Rice Bran)",
    category: "animalbirds-feeds",
    image: "/images/13_DORB-De-Oiled-Rice-Bran_1-300x300.jpg",
  },
  {
    slug: "fish-meal",
    name: "Fish Meal",
    category: "animalbirds-feeds",
    image: "/images/11_Fish-Meal_3-300x289.webp",
  },
  {
    slug: "groundnut-cake",
    name: "Groundnut Cake (GNC)",
    category: "animalbirds-feeds",
    image: "/images/5_Groundnut-Cake-GNC_1.jpg",
  },
  {
    slug: "horse-feed",
    name: "Horse Feed",
    category: "animalbirds-feeds",
    image: "/images/22_Horse-Feed_1-300x261.jpg",
  },
  {
    slug: "maize-feed",
    name: "Maize (Corn) Feed",
    category: "animalbirds-feeds",
    image: "/images/1_Maize_1-300x300.jpg",
  },
  {
    slug: "maize-gluten",
    name: "Maize Gluten",
    category: "animalbirds-feeds",
    image: "/images/16_Maize-Gluten_1-300x218.png",
  },
  {
    slug: "meat-bone-meal",
    name: "Meat & Bone Meal",
    category: "animalbirds-feeds",
    image: "/images/12_Meat-Bone-Meal_1-300x200.jpg",
  },
  {
    slug: "millets-feed",
    name: "Millets Feed",
    category: "animalbirds-feeds",
    image: "/images/25_Millets_3-300x300.jpg",
  },
  {
    slug: "mustard-oil-cake",
    name: "Mustard Oil Cake",
    category: "animalbirds-feeds",
    image: "/images/6_Mustard-Oil-Cake_2-300x225.jpg",
  },
];

export const whyUs = [
  {
    n: "01",
    title: "Experience and Expertise",
    body: "With years of experience in the spice export industry, SAM Exim has developed a deep understanding of global markets and customer preferences. Our extensive network and industry knowledge enable us to deliver superior products and services that exceed expectations.",
  },
  {
    n: "02",
    title: "Commitment to Quality",
    body: "Quality is the cornerstone of our operations. From sourcing to packaging, we maintain strict quality control standards to ensure that our products meet international food safety norms, including ISO and HACCP certifications.",
  },
  {
    n: "03",
    title: "Sustainable Practices",
    body: "We believe in responsible sourcing and sustainable farming practices. By partnering with ethical farmers and adopting eco-friendly methods, we ensure minimal environmental impact while maintaining the highest quality standards.",
  },
  {
    n: "04",
    title: "Customer-Centric Approach",
    body: "At SAM Exim, customer satisfaction is our priority. We offer tailored solutions to meet specific requirements, ensuring that every client’s unique needs are met with efficiency and professionalism.",
  },
  {
    n: "05",
    title: "Global Reach",
    body: "Our robust supply chain and logistics network allow us to deliver our products to clients across the globe. Whether you are in the Americas, Europe, Asia, or Africa, SAM Exim ensures timely and reliable delivery.",
  },
  {
    n: "06",
    title: "Innovative Packaging Solutions",
    body: "SAM Exim uses advanced packaging technologies designed to preserve the freshness, aroma, and natural qualities of spices. Our customizable and eco-friendly packaging options ensure extended shelf life and meet the specific branding or logistical requirements of clients worldwide.",
  },
];

export const certifications = [
  {
    name: "APEDA RCMC",
    image: "/images/APEDA-RCMC.png",
    fullImage:
      "/images/APEDA-RCMC-SAM-EXIM_pages-to-jpg-0001-1-scaled-1.jpg",
  },
  {
    name: "Baghban Trademark Certificate",
    image:
      "/images/WhatsApp-Image-2025-09-09-at-17.24.05_27477982-212x300.jpg",
    fullImage:
      "/images/Baghban-Trademark-Certificate_page-scaled-1.jpg",
  },
  {
    name: "CBC RCMC",
    image:
      "/images/WhatsApp-Image-2025-09-09-at-17.24.06_8794454e-208x300.jpg",
    fullImage:
      "/images/CBC-RCMC_page-1.jpg",
  },
  {
    name: "FSSAI",
    image: "/images/Fssai.png",
    fullImage:
      "/images/FSSAI-License-Updated_page-1.jpg",
  },
  {
    name: "IEC",
    image: "/images/IEC-300x169.jpg",
    fullImage:
      "/images/IEC_SAM-EXIM_page-1-1-scaled.jpg",
  },
  {
    name: "RCMC Spice Board",
    image:
      "/images/Spice-Board-300x300.jpg",
    fullImage:
      "/images/RCMC-Spice-Board_page-1-scaled.jpg",
  },
  {
    name: "GST",
    image: "/images/GST.png",
    fullImage: "/images/SAM-EXIM-GST-1.jpg",
  },
  {
    name: "Udyam Registration Certificate",
    image: "/images/MSME-300x240.webp",
    fullImage:
      "/images/Udyam-Registration-Certificate-scaled-1.jpg",
  },
];

export const promises = [
  {
    title: "Always Fresh",
    body: "Every product is sourced and processed to preserve natural freshness, delivering vibrant flavors straight to your kitchen.",
    iconUrl: "/images/always-fresh.png",
  },
  {
    title: "100% Natural",
    body: "Spices crafted without artificial additives, ensuring pure, authentic taste in every pinch.",
    iconUrl: "/images/natural.png",
  },
  {
    title: "Best Quality",
    body: "Strict quality control guarantees premium-grade spices that meet international standards.",
    iconUrl: "/images/best-quality.png",
  },
  {
    title: "Food safety",
    body: "Certified processes and hygienic packaging maintain the highest levels of food safety from farm to table.",
    iconUrl: "/images/food-safety.png",
  },
];

export const stats = [
  { value: "4+", label: "YEARS OF EXPERIENCE" },
  { value: "10+", label: "EXPERIENCE STAFF" },
  { value: "8+", label: "OVERSEAS CLIENTS" },
];

export const blogs = [
  {
    slug: "all-you-should-know-about-herbs-masala",
    title: "All You Should Know About Herbs Masala: The Secret of Flavorful Cooking",
    image:
      "/images/image-3311-300x101.jpg",
    desc: "Indian cuisine is known for its rich flavors, aromatic dishes, and colorful presentation. One key ingredient that makes these dishes irresistible is herbs masala. From everyday curries to festive feasts, herbs masala plays a pivotal role in enhancing taste, aroma, and health benefits.",
  },
  {
    slug: "what-is-masala-different-types-of-masala",
    title:
      "What Is Masala? Different Types of Masala and Popular Indian Spice Blends",
    image: "/images/image-105-300x150.jpg",
    desc: "In every Indian kitchen, there’s a secret ingredient that ties flavors, aromas, and emotions together — Masala. Whether it’s the rich warmth of garam masala in a curry or the tangy kick of chaat masala sprinkled on fruit, masala lies at the heart of Indian cooking.",
  },
  {
    slug: "garam-masalas",
    title: "Garam Masalas",
    image:
      "/images/category4_360x.jpg-300x200.jpg",
    desc: "Garam Masala is not just a spice blend — it's a fragrant, flavorful essence of Indian cooking. Translating to “hot spice mix,” it brings warmth, complexity, and depth to curries, stews, rice dishes, and even some desserts.",
  },
  {
    slug: "dry-fruit-mixture",
    title: "Dry Fruit Mixture: A Crunchy Blend of Taste & Nutrition",
    image:
      "/images/Rectangle-33-300x150.jpg",
    desc: "When it comes to healthy snacking, nothing beats the richness of a dry fruit mixture. Packed with energy, essential nutrients, and natural sweetness, this blend is a perfect choice for both health-conscious individuals and food lovers alike.",
  },
];

