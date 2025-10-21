import { supabase } from '../lib/supabase';

const products = [
  // FASHION - Clothing
  { name: 'Oversized Linen Blazer', category: 'Fashion', subcategory: 'Outerwear', price: 129.99, brand: 'Everlane', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Relaxed fit linen blazer perfect for summer', stock: 45, rating: 4.5 },
  { name: 'High-Waisted Wide Leg Jeans', category: 'Fashion', subcategory: 'Denim', price: 89.00, brand: "Levi's", image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Classic wide leg denim in medium wash', stock: 120, rating: 4.7 },
  { name: 'Silk Slip Dress', category: 'Fashion', subcategory: 'Dresses', price: 158.00, brand: 'Reformation', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Elegant silk slip dress with adjustable straps', stock: 35, rating: 4.8 },
  { name: 'Cotton Oversized T-Shirt', category: 'Fashion', subcategory: 'Tops', price: 35.00, brand: 'COS', image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Premium cotton tee with relaxed fit', stock: 200, rating: 4.3 },
  { name: 'Pleated Midi Skirt', category: 'Fashion', subcategory: 'Bottoms', price: 78.00, brand: 'Zara', image: 'https://images.pexels.com/photos/7679885/pexels-photo-7679885.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Flowing pleated skirt in neutral tones', stock: 65, rating: 4.4 },
  { name: 'Trench Coat Classic', category: 'Fashion', subcategory: 'Outerwear', price: 245.00, brand: 'Burberry', image: 'https://images.pexels.com/photos/2065195/pexels-photo-2065195.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Timeless trench coat in beige', stock: 28, rating: 4.9 },
  { name: 'Cashmere Crewneck Sweater', category: 'Fashion', subcategory: 'Knitwear', price: 185.00, brand: 'Uniqlo', image: 'https://images.pexels.com/photos/7679670/pexels-photo-7679670.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Soft cashmere sweater in multiple colors', stock: 90, rating: 4.6 },
  { name: 'Leather Ankle Boots', category: 'Fashion', subcategory: 'Shoes', price: 198.00, brand: 'Acne Studios', image: 'https://images.pexels.com/photos/5657421/pexels-photo-5657421.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Chelsea-style leather boots', stock: 55, rating: 4.7 },
  { name: 'Cropped Cardigan', category: 'Fashion', subcategory: 'Knitwear', price: 68.00, brand: 'Mango', image: 'https://images.pexels.com/photos/5870356/pexels-photo-5870356.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Soft cropped cardigan with pearl buttons', stock: 75, rating: 4.2 },
  { name: 'Tailored Trousers', category: 'Fashion', subcategory: 'Bottoms', price: 95.00, brand: 'Massimo Dutti', image: 'https://images.pexels.com/photos/7679465/pexels-photo-7679465.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Professional tailored pants in wool blend', stock: 85, rating: 4.5 },

  // FASHION - Accessories
  { name: 'Leather Crossbody Bag', category: 'Fashion', subcategory: 'Bags', price: 175.00, brand: 'Coach', image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Compact leather crossbody in cognac', stock: 42, rating: 4.6 },
  { name: 'Gold Hoop Earrings', category: 'Fashion', subcategory: 'Jewelry', price: 48.00, brand: 'Mejuri', image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Classic gold plated hoop earrings', stock: 150, rating: 4.8 },
  { name: 'Silk Scarf Print', category: 'Fashion', subcategory: 'Accessories', price: 65.00, brand: 'Hermès', image: 'https://images.pexels.com/photos/6069896/pexels-photo-6069896.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Printed silk scarf in vibrant colors', stock: 38, rating: 4.7 },
  { name: 'Minimalist Watch', category: 'Fashion', subcategory: 'Watches', price: 225.00, brand: 'Daniel Wellington', image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Sleek minimalist watch with leather strap', stock: 65, rating: 4.4 },
  { name: 'Wide Brim Hat', category: 'Fashion', subcategory: 'Accessories', price: 58.00, brand: 'Lack of Color', image: 'https://images.pexels.com/photos/984619/pexels-photo-984619.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Straw wide brim hat for summer', stock: 48, rating: 4.3 },

  // BEAUTY - Skincare
  { name: 'Hyaluronic Acid Serum', category: 'Beauty', subcategory: 'Skincare', price: 32.00, brand: 'The Ordinary', image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Intense hydration serum with HA', stock: 180, rating: 4.8 },
  { name: 'Vitamin C Brightening Cream', category: 'Beauty', subcategory: 'Skincare', price: 45.00, brand: 'Drunk Elephant', image: 'https://images.pexels.com/photos/3762875/pexels-photo-3762875.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Brightening cream with vitamin C', stock: 95, rating: 4.7 },
  { name: 'Retinol Night Cream', category: 'Beauty', subcategory: 'Skincare', price: 68.00, brand: 'CeraVe', image: 'https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Anti-aging retinol night treatment', stock: 110, rating: 4.6 },
  { name: 'Gentle Foaming Cleanser', category: 'Beauty', subcategory: 'Skincare', price: 24.00, brand: 'La Roche-Posay', image: 'https://images.pexels.com/photos/4465121/pexels-photo-4465121.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Gentle daily cleanser for all skin types', stock: 145, rating: 4.5 },
  { name: 'Niacinamide Serum', category: 'Beauty', subcategory: 'Skincare', price: 38.00, brand: 'Paula\'s Choice', image: 'https://images.pexels.com/photos/3735684/pexels-photo-3735684.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Pore-minimizing niacinamide serum', stock: 125, rating: 4.7 },

  // BEAUTY - Makeup
  { name: 'Matte Liquid Lipstick', category: 'Beauty', subcategory: 'Makeup', price: 22.00, brand: 'Fenty Beauty', image: 'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Long-lasting matte liquid lipstick', stock: 160, rating: 4.6 },
  { name: 'Foundation Stick', category: 'Beauty', subcategory: 'Makeup', price: 42.00, brand: 'MAC', image: 'https://images.pexels.com/photos/2587370/pexels-photo-2587370.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Buildable foundation stick with full coverage', stock: 88, rating: 4.4 },
  { name: 'Eyeshadow Palette Neutral', category: 'Beauty', subcategory: 'Makeup', price: 54.00, brand: 'Urban Decay', image: 'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&cs=tinysrgb&w=800', description: '12-shade neutral eyeshadow palette', stock: 72, rating: 4.8 },
  { name: 'Cream Blush', category: 'Beauty', subcategory: 'Makeup', price: 28.00, brand: 'Glossier', image: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Dewy cream blush in multiple shades', stock: 135, rating: 4.5 },
  { name: 'Volumizing Mascara', category: 'Beauty', subcategory: 'Makeup', price: 25.00, brand: 'Maybelline', image: 'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Dramatic volume mascara in black', stock: 195, rating: 4.3 },

  // HOME DECOR
  { name: 'Ceramic Vase Set', category: 'Home', subcategory: 'Decor', price: 68.00, brand: 'West Elm', image: 'https://images.pexels.com/photos/1027899/pexels-photo-1027899.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Set of 3 minimalist ceramic vases', stock: 55, rating: 4.6 },
  { name: 'Velvet Throw Pillows', category: 'Home', subcategory: 'Textiles', price: 45.00, brand: 'H&M Home', image: 'https://images.pexels.com/photos/1838554/pexels-photo-1838554.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Pair of luxe velvet throw pillows', stock: 98, rating: 4.5 },
  { name: 'Wall Art Print Set', category: 'Home', subcategory: 'Wall Art', price: 89.00, brand: 'Desenio', image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Abstract art prints set of 3', stock: 42, rating: 4.4 },
  { name: 'Scented Candle Trio', category: 'Home', subcategory: 'Fragrance', price: 58.00, brand: 'Diptyque', image: 'https://images.pexels.com/photos/1813466/pexels-photo-1813466.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Luxury scented candles gift set', stock: 75, rating: 4.8 },
  { name: 'Linen Bedding Set', category: 'Home', subcategory: 'Textiles', price: 185.00, brand: 'Parachute', image: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Queen size linen duvet and pillowcase set', stock: 38, rating: 4.7 },
  { name: 'Rattan Storage Basket', category: 'Home', subcategory: 'Storage', price: 42.00, brand: 'CB2', image: 'https://images.pexels.com/photos/4099237/pexels-photo-4099237.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Natural rattan storage basket with handles', stock: 68, rating: 4.3 },

  // TRAVEL & LIFESTYLE
  { name: 'Leather Weekender Bag', category: 'Travel', subcategory: 'Luggage', price: 245.00, brand: 'Away', image: 'https://images.pexels.com/photos/1159031/pexels-photo-1159031.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Premium leather weekend travel bag', stock: 32, rating: 4.7 },
  { name: 'Travel Organizer Set', category: 'Travel', subcategory: 'Accessories', price: 35.00, brand: 'Muji', image: 'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Packing cubes and organizers set', stock: 115, rating: 4.4 },
  { name: 'Portable Espresso Maker', category: 'Travel', subcategory: 'Gadgets', price: 79.00, brand: 'Wacaco', image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Manual portable espresso machine', stock: 58, rating: 4.5 },
  { name: 'Yoga Mat Premium', category: 'Wellness', subcategory: 'Fitness', price: 88.00, brand: 'Lululemon', image: 'https://images.pexels.com/photos/4325484/pexels-photo-4325484.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'High-grip yoga mat 5mm thick', stock: 92, rating: 4.8 },
  { name: 'Stainless Water Bottle', category: 'Wellness', subcategory: 'Hydration', price: 42.00, brand: 'Hydro Flask', image: 'https://images.pexels.com/photos/4474031/pexels-photo-4474031.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Insulated water bottle 32oz', stock: 145, rating: 4.6 },

  // TECH & GADGETS
  { name: 'Wireless Earbuds Pro', category: 'Tech', subcategory: 'Audio', price: 199.00, brand: 'Sony', image: 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Noise-canceling wireless earbuds', stock: 78, rating: 4.7 },
  { name: 'Smart Watch Fitness', category: 'Tech', subcategory: 'Wearables', price: 279.00, brand: 'Apple', image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Fitness tracking smart watch', stock: 65, rating: 4.8 },
  { name: 'Portable Charger 20000mAh', category: 'Tech', subcategory: 'Accessories', price: 45.00, brand: 'Anker', image: 'https://images.pexels.com/photos/4068314/pexels-photo-4068314.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'High capacity portable power bank', stock: 125, rating: 4.5 },
  { name: 'LED Ring Light', category: 'Tech', subcategory: 'Camera', price: 68.00, brand: 'Neewer', image: 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800', description: '18-inch LED ring light with stand', stock: 52, rating: 4.4 },

  // FOOD & BEVERAGES
  { name: 'Organic Coffee Beans', category: 'Food', subcategory: 'Beverages', price: 22.00, brand: 'Blue Bottle', image: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Single origin organic coffee 12oz', stock: 185, rating: 4.7 },
  { name: 'Matcha Green Tea Powder', category: 'Food', subcategory: 'Beverages', price: 28.00, brand: 'Encha', image: 'https://images.pexels.com/photos/4021871/pexels-photo-4021871.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Premium ceremonial grade matcha', stock: 95, rating: 4.6 },
  { name: 'Artisan Chocolate Box', category: 'Food', subcategory: 'Snacks', price: 45.00, brand: 'Vosges', image: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Exotic artisan chocolate collection', stock: 72, rating: 4.8 },
  { name: 'Olive Oil Extra Virgin', category: 'Food', subcategory: 'Pantry', price: 32.00, brand: 'Brightland', image: 'https://images.pexels.com/photos/33783/olive-oil-salad-dressing-cooking-olive.jpg?auto=compress&cs=tinysrgb&w=800', description: 'Cold-pressed EVOO from California', stock: 110, rating: 4.5 },

  // BOOKS & STATIONERY
  { name: 'Leather Journal', category: 'Stationery', subcategory: 'Notebooks', price: 38.00, brand: 'Moleskine', image: 'https://images.pexels.com/photos/1809340/pexels-photo-1809340.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Premium leather bound journal', stock: 88, rating: 4.6 },
  { name: 'Fountain Pen Set', category: 'Stationery', subcategory: 'Writing', price: 125.00, brand: 'Lamy', image: 'https://images.pexels.com/photos/1053687/pexels-photo-1053687.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Classic fountain pen with ink set', stock: 42, rating: 4.7 },
  { name: 'Desk Organizer Wood', category: 'Stationery', subcategory: 'Organization', price: 55.00, brand: 'Grovemade', image: 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Handcrafted wooden desk organizer', stock: 35, rating: 4.5 },

  // ADDITIONAL FASHION
  { name: 'Leather Moto Jacket', category: 'Fashion', subcategory: 'Outerwear', price: 398.00, brand: 'AllSaints', image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Classic leather motorcycle jacket', stock: 22, rating: 4.9 },
  { name: 'Knit Beanie', category: 'Fashion', subcategory: 'Accessories', price: 32.00, brand: 'Carhartt', image: 'https://images.pexels.com/photos/4498156/pexels-photo-4498156.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Warm knit beanie in multiple colors', stock: 165, rating: 4.3 },
  { name: 'Denim Jacket Vintage', category: 'Fashion', subcategory: 'Outerwear', price: 98.00, brand: "Levi's", image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Classic vintage wash denim jacket', stock: 78, rating: 4.6 },
  { name: 'Athletic Leggings', category: 'Fashion', subcategory: 'Activewear', price: 68.00, brand: 'Alo Yoga', image: 'https://images.pexels.com/photos/4498156/pexels-photo-4498156.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'High-waisted compression leggings', stock: 142, rating: 4.7 },
  { name: 'Sports Bra', category: 'Fashion', subcategory: 'Activewear', price: 48.00, brand: 'Nike', image: 'https://images.pexels.com/photos/5069318/pexels-photo-5069318.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Medium support sports bra', stock: 125, rating: 4.5 },

  // MORE BEAUTY
  { name: 'Face Oil Luxury', category: 'Beauty', subcategory: 'Skincare', price: 78.00, brand: 'Vintner\'s Daughter', image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Botanical face oil with 22 ingredients', stock: 48, rating: 4.9 },
  { name: 'Sheet Mask Pack', category: 'Beauty', subcategory: 'Skincare', price: 24.00, brand: 'Dr. Jart+', image: 'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Hydrating sheet mask 10-pack', stock: 155, rating: 4.4 },
  { name: 'Lip Balm Tinted', category: 'Beauty', subcategory: 'Makeup', price: 18.00, brand: 'Fresh', image: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Sugar tinted lip treatment SPF 15', stock: 185, rating: 4.6 },
  { name: 'Setting Spray', category: 'Beauty', subcategory: 'Makeup', price: 32.00, brand: 'Urban Decay', image: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'All Nighter makeup setting spray', stock: 102, rating: 4.7 },

  // MORE HOME
  { name: 'Table Lamp Modern', category: 'Home', subcategory: 'Lighting', price: 125.00, brand: 'IKEA', image: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Minimalist table lamp with dimmer', stock: 45, rating: 4.5 },
  { name: 'Area Rug Wool', category: 'Home', subcategory: 'Textiles', price: 285.00, brand: 'Ruggable', image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Washable wool area rug 5x7', stock: 28, rating: 4.6 },
  { name: 'Coffee Table Book', category: 'Home', subcategory: 'Decor', price: 58.00, brand: 'Assouline', image: 'https://images.pexels.com/photos/1809340/pexels-photo-1809340.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Luxury coffee table book on fashion', stock: 52, rating: 4.4 },
  { name: 'Mirror Round Wall', category: 'Home', subcategory: 'Decor', price: 95.00, brand: 'Urban Outfitters', image: 'https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Gold frame round wall mirror 24"', stock: 38, rating: 4.5 },
  { name: 'Plant Stand Wooden', category: 'Home', subcategory: 'Furniture', price: 68.00, brand: 'Target', image: 'https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Mid-century plant stand for indoor plants', stock: 55, rating: 4.3 },

  // MORE ACCESSORIES
  { name: 'Sunglasses Aviator', category: 'Fashion', subcategory: 'Accessories', price: 158.00, brand: 'Ray-Ban', image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Classic aviator sunglasses with UV protection', stock: 98, rating: 4.7 },
  { name: 'Belt Leather Brown', category: 'Fashion', subcategory: 'Accessories', price: 75.00, brand: 'Nisolo', image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Full grain leather belt handmade', stock: 88, rating: 4.5 },
  { name: 'Phone Case Leather', category: 'Tech', subcategory: 'Accessories', price: 45.00, brand: 'Nomad', image: 'https://images.pexels.com/photos/4068314/pexels-photo-4068314.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Leather phone case with cardholder', stock: 125, rating: 4.4 },
  { name: 'Wallet Minimalist', category: 'Fashion', subcategory: 'Accessories', price: 68.00, brand: 'Bellroy', image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Slim leather wallet RFID blocking', stock: 95, rating: 4.6 },

  // WELLNESS & FITNESS
  { name: 'Resistance Bands Set', category: 'Wellness', subcategory: 'Fitness', price: 35.00, brand: 'TRX', image: 'https://images.pexels.com/photos/4325484/pexels-photo-4325484.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Exercise resistance bands 5-piece set', stock: 115, rating: 4.5 },
  { name: 'Foam Roller', category: 'Wellness', subcategory: 'Recovery', price: 42.00, brand: 'TriggerPoint', image: 'https://images.pexels.com/photos/4325484/pexels-photo-4325484.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'High density foam roller for muscle recovery', stock: 78, rating: 4.6 },
  { name: 'Meditation Cushion', category: 'Wellness', subcategory: 'Mindfulness', price: 58.00, brand: 'Gaiam', image: 'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Zafu meditation cushion with buckwheat fill', stock: 52, rating: 4.4 },
  { name: 'Essential Oil Diffuser', category: 'Wellness', subcategory: 'Aromatherapy', price: 48.00, brand: 'Vitruvi', image: 'https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Ultrasonic essential oil diffuser', stock: 88, rating: 4.5 },
  { name: 'Sleep Mask Silk', category: 'Wellness', subcategory: 'Sleep', price: 32.00, brand: 'Slip', image: 'https://images.pexels.com/photos/271897/pexels-photo-271897.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Pure mulberry silk sleep mask', stock: 125, rating: 4.7 },

  // JEWELRY
  { name: 'Layered Necklace Set', category: 'Fashion', subcategory: 'Jewelry', price: 78.00, brand: 'Gorjana', image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Delicate layered necklace set of 3', stock: 92, rating: 4.6 },
  { name: 'Stackable Rings', category: 'Fashion', subcategory: 'Jewelry', price: 55.00, brand: 'Catbird', image: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Sterling silver stackable rings set', stock: 108, rating: 4.5 },
  { name: 'Chain Bracelet Gold', category: 'Fashion', subcategory: 'Jewelry', price: 68.00, brand: 'Monica Vinader', image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Gold vermeil chain bracelet', stock: 75, rating: 4.7 },
  { name: 'Pearl Stud Earrings', category: 'Fashion', subcategory: 'Jewelry', price: 85.00, brand: 'Mikimoto', image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Freshwater pearl stud earrings', stock: 65, rating: 4.8 },

  // FOOTWEAR
  { name: 'White Sneakers Leather', category: 'Fashion', subcategory: 'Shoes', price: 125.00, brand: 'Common Projects', image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Minimalist white leather sneakers', stock: 95, rating: 4.8 },
  { name: 'Loafers Suede', category: 'Fashion', subcategory: 'Shoes', price: 158.00, brand: 'Tod\'s', image: 'https://images.pexels.com/photos/6069896/pexels-photo-6069896.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Classic suede loafers in navy', stock: 48, rating: 4.6 },
  { name: 'Sandals Leather', category: 'Fashion', subcategory: 'Shoes', price: 88.00, brand: 'Birkenstock', image: 'https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Comfortable leather sandals', stock: 118, rating: 4.7 },
  { name: 'Running Shoes', category: 'Fashion', subcategory: 'Shoes', price: 138.00, brand: 'Nike', image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Performance running shoes with cushioning', stock: 102, rating: 4.5 },
  { name: 'Heeled Mules', category: 'Fashion', subcategory: 'Shoes', price: 118.00, brand: 'Madewell', image: 'https://images.pexels.com/photos/5657421/pexels-photo-5657421.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Leather heeled mules 3" heel', stock: 58, rating: 4.4 },

  // MORE TECH
  { name: 'Laptop Sleeve', category: 'Tech', subcategory: 'Accessories', price: 55.00, brand: 'Bellroy', image: 'https://images.pexels.com/photos/4068314/pexels-photo-4068314.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Premium leather laptop sleeve 13"', stock: 82, rating: 4.6 },
  { name: 'Wireless Mouse', category: 'Tech', subcategory: 'Computer', price: 68.00, brand: 'Logitech', image: 'https://images.pexels.com/photos/4068314/pexels-photo-4068314.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Ergonomic wireless mouse', stock: 125, rating: 4.5 },
  { name: 'Bluetooth Speaker', category: 'Tech', subcategory: 'Audio', price: 95.00, brand: 'Sonos', image: 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Portable Bluetooth speaker waterproof', stock: 72, rating: 4.7 },
  { name: 'Webcam HD', category: 'Tech', subcategory: 'Computer', price: 88.00, brand: 'Logitech', image: 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800', description: '1080p HD webcam with autofocus', stock: 58, rating: 4.4 },

  // FRAGRANCE
  { name: 'Eau de Parfum Floral', category: 'Beauty', subcategory: 'Fragrance', price: 128.00, brand: 'Jo Malone', image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Floral eau de parfum 100ml', stock: 52, rating: 4.8 },
  { name: 'Body Lotion Scented', category: 'Beauty', subcategory: 'Body Care', price: 38.00, brand: 'Aesop', image: 'https://images.pexels.com/photos/3738339/pexels-photo-3738339.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Hydrating scented body lotion', stock: 88, rating: 4.5 },
  { name: 'Hand Cream Luxury', category: 'Beauty', subcategory: 'Body Care', price: 28.00, brand: 'L\'Occitane', image: 'https://images.pexels.com/photos/3738339/pexels-photo-3738339.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Shea butter hand cream 30ml', stock: 145, rating: 4.6 },

  // BAGS
  { name: 'Tote Bag Canvas', category: 'Fashion', subcategory: 'Bags', price: 68.00, brand: 'Baggu', image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Large canvas tote bag', stock: 112, rating: 4.4 },
  { name: 'Backpack Leather', category: 'Fashion', subcategory: 'Bags', price: 225.00, brand: 'Matt & Nat', image: 'https://images.pexels.com/photos/1545998/pexels-photo-1545998.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Vegan leather backpack with laptop sleeve', stock: 45, rating: 4.7 },
  { name: 'Clutch Evening', category: 'Fashion', subcategory: 'Bags', price: 98.00, brand: 'Kate Spade', image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Elegant evening clutch with chain strap', stock: 38, rating: 4.5 },
  { name: 'Belt Bag Nylon', category: 'Fashion', subcategory: 'Bags', price: 55.00, brand: 'Lululemon', image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Sporty nylon belt bag', stock: 128, rating: 4.6 },

  // FINAL ADDITIONS
  { name: 'Hair Dryer Ionic', category: 'Beauty', subcategory: 'Hair Care', price: 158.00, brand: 'Dyson', image: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Professional ionic hair dryer', stock: 35, rating: 4.9 },
  { name: 'Straightener Ceramic', category: 'Beauty', subcategory: 'Hair Care', price: 128.00, brand: 'GHD', image: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Ceramic hair straightener', stock: 42, rating: 4.7 },
  { name: 'Blanket Weighted', category: 'Home', subcategory: 'Textiles', price: 118.00, brand: 'Gravity', image: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=800', description: '15lb weighted blanket for better sleep', stock: 52, rating: 4.8 },
  { name: 'Cookbook Vegan', category: 'Food', subcategory: 'Books', price: 35.00, brand: 'Thug Kitchen', image: 'https://images.pexels.com/photos/1809340/pexels-photo-1809340.jpeg?auto=compress&cs=tinysrgb&w=800', description: 'Vegan cooking recipes cookbook', stock: 68, rating: 4.5 },
];

export async function seedProducts() {
  console.log('Starting product seeding...');

  for (const product of products) {
    const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const { error } = await supabase
      .from('products')
      .insert({
        name: product.name,
        slug: slug,
        category: product.category,
        subcategory: product.subcategory,
        base_price: product.price,
        currency: 'USD',
        description: product.description,
        images: { primary: product.image, gallery: [product.image] },
        stock_level: product.stock,
        rating: product.rating,
        review_count: Math.floor(Math.random() * 500) + 10,
        is_published: true,
        is_cloneable: true,
        features: { brand: product.brand },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

    if (error) {
      if (error.code === '23505') {
        console.log(`○ Skipped (exists): ${product.name}`);
      } else {
        console.error(`Error seeding ${product.name}:`, error.message);
      }
    } else {
      console.log(`✓ Seeded: ${product.name}`);
    }
  }

  console.log(`\nProduct seeding complete! ${products.length} products processed.`);
  return products.length;
}
