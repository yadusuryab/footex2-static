const fs = require('fs');
const path = require('path');

const brands = ['Nike', 'Adidas', 'Puma', 'New Balance', 'Reebok', 'Converse', 'Vans', 'Under Armour', 'Skechers', 'Asics'];
const categories = ['Running', 'Basketball', 'Lifestyle', 'Casual', 'Training', 'Walking', 'Football', 'Tennis'];
const colors = ['Black', 'White', 'Red', 'Blue', 'Green', 'Yellow', 'Gray', 'Brown', 'Navy', 'Orange', 'Purple', 'Pink'];
const models = {
  'Nike': ['Air Max', 'Air Force', 'Dunk', 'React', 'Pegasus', 'Joyride', 'Metcon', 'Zoom'],
  'Adidas': ['Ultraboost', 'NMD', 'Superstar', 'Stan Smith', 'Gazelle', 'Campus', 'Forum', 'ZX'],
  'Puma': ['RS-X', 'Cali', 'Rider', 'Basket', 'Suede', 'Clyde', 'Roma', 'Cell'],
  'New Balance': ['574', '990', '997', '550', '327', '2002R', '9060', '480'],
  'Reebok': ['Classic', 'Club C', 'Nano', 'Floatride', 'Zig', 'Question', 'Answer'],
  'Converse': ['Chuck Taylor', 'Run Star', 'One Star', 'Jack Purcell', 'Pro Leather'],
  'Vans': ['Old Skool', 'Sk8-Hi', 'Authentic', 'Era', 'Slip-On', 'Checkerboard'],
  'Under Armour': ['Curry', 'HOVR', 'Charged', 'Assert', 'Project Rock'],
  'Skechers': ['Go Walk', 'D-Lites', 'Arch Fit', 'Summit', 'Uno'],
  'Asics': ['Gel-Kayano', 'Gel-Nimbus', 'Gel-Cumulus', 'GT-2000', 'Metaspeed']
};

const generateShoes = () => {
  const shoes = [];
  const basePrice = 999;
  
  for (let i = 1; i <= 444; i++) {
    const brand = brands[Math.floor(Math.random() * brands.length)];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const model = models[brand][Math.floor(Math.random() * models[brand].length)];
    
    // 70% base price, 30% have extra amount
    const hasExtraAmount = Math.random() > 0.7;
    const extraAmount = hasExtraAmount ? Math.floor(Math.random() * 500) + 100 : 0;
    const finalPrice = basePrice + extraAmount;
    
    // 25% chance of having an offer
    const isOffer = Math.random() > 0.75;
    const offerPrice = isOffer ? Math.floor(finalPrice * (0.7 + Math.random() * 0.2)) : null;
    
    const colorCount = Math.floor(Math.random() * 3) + 1;
    const selectedColors = [];
    for (let j = 0; j < colorCount; j++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      if (!selectedColors.includes(color)) {
        selectedColors.push(color);
      }
    }
    
    // Generate image paths - assuming naming convention
    const images = [];
    for (let imgNum = 1; imgNum <= 3; imgNum++) {
      const colorForImage = selectedColors[0].toLowerCase();
      images.push({
        asset: { 
          url: `/images/shoes/${brand.toLowerCase()}-${model.toLowerCase().replace(' ', '-')}-${colorForImage}-${imgNum}.jpg` 
        }
      });
    }
    
    shoes.push({
      _id: `shoe_${i.toString().padStart(3, '0')}`,
      productName: `${brand} ${model} ${selectedColors[0]}`,
      shoeBrand: brand,
      category: category,
      sizes: [6, 7, 8, 9, 10, 11, 12],
      colorVariants: selectedColors,
      images: images,
      description: `Premium ${category.toLowerCase()} shoes from ${brand}. Features advanced cushioning and durable materials for maximum comfort and performance.`,
      madeIn: ['Vietnam', 'China', 'Indonesia', 'USA', 'India'][Math.floor(Math.random() * 5)],
      price: finalPrice,
      basePrice: basePrice,
      extraAmount: extraAmount,
      isOffer: isOffer,
      offerPrice: offerPrice,
      buyOneGetOne: Math.random() > 0.95, // 5% chance
      stock: Math.floor(Math.random() * 50) + 5,
      _createdAt: new Date(2024, 0, Math.floor(Math.random() * 365) + 1).toISOString().split('T')[0],
      orderNumber: i,
      features: ['Lightweight', 'Breathable', 'Durable', 'Comfortable', 'Flexible'].slice(0, Math.floor(Math.random() * 3) + 2)
    });
  }
  
  return shoes;
};

const shoesData = generateShoes();

// Write to JSON file
const outputPath = path.join(__dirname, '../public/data/shoes.json');
fs.writeFileSync(outputPath, JSON.stringify({ shoes: shoesData }, null, 2));
console.log(`Generated ${shoesData.length} shoe products at ${outputPath}`);