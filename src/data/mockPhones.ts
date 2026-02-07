import type { Phone } from '@/types/phone';

export const MOCK_PHONES: Phone[] = [
  {
    id: '1',
    name: 'Pixel 8 Pro',
    brand: 'Google',
    operatingSystem: 'Android',
    price: 999,
    previousPrice: 999,
    currency: 'USD',
    imageUrl: 'https://i5.walmartimages.com/seo/Google-Pixel-Pixel-8-Pro-5G-128GB-Smartphone-Unlocked-Brown_e7833cf8-623a-4b24-b379-9279e601019d.72aa46bc524f3fa4e3624404f08278b4.jpeg',
    images: [
      'https://i5.walmartimages.com/seo/Google-Pixel-Pixel-8-Pro-5G-128GB-Smartphone-Unlocked-Brown_e7833cf8-623a-4b24-b379-9279e601019d.72aa46bc524f3fa4e3624404f08278b4.jpeg',
      'https://fdn2.gsmarena.com/imgroot/photos/24/Google-pixel-8-pro/lifestyle/-1024x768m/gsmarena_001.jpg'
    ],
    backCameraMP: 50,
    frontCameraMP: 10,
    cameraCount: 3,
    description: 'Google Pixel 8 Pro — flagship with advanced AI features and a versatile camera system.',
    cameraDescription: 'Outstanding camera with strong low-light performance, natural colors, and reliable AI-powered processing.',
    specs: { ram: '12 GB', battery: '5050 mAh', storage: '256 GB', screenSize: '6.7"', weight: '212 g', chargerType: 'USB-C (30W)', network: '5G' }

  },
  {
    id: '2',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    operatingSystem: 'iOS',
    price: 1199,
    previousPrice: 1199,
    currency: 'USD',
    imageUrl: 'https://images-cdn.ubuy.et/66ac3cf2bf77aa3b6907928c-apple-iphone-15-pro-max-1tb-blue.jpg',
    images: [
      'https://images-cdn.ubuy.et/66ac3cf2bf77aa3b6907928c-apple-iphone-15-pro-max-1tb-blue.jpg',
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-max-gold-hero'
    ],
    backCameraMP: 48,
    frontCameraMP: 12,
    cameraCount: 3,
    description: 'Apple iPhone 15 Pro Max — premium build, Pro camera suite, and iOS ecosystem.',
    cameraDescription: 'Exceptional camera with sharp detail, great dynamic range, and a very strong zoom system.',
    specs: { ram: '8 GB', battery: '4383 mAh', storage: '512 GB', screenSize: '6.7"', weight: '221 g', chargerType: 'USB-C (20W)', network: '5G' }

  },
  {
    id: '3',
    name: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    operatingSystem: 'Android',
    price: 1299,
    previousPrice: 1329,
    currency: 'USD',
    imageUrl: 'https://images.samsung.com/is/image/samsung/assets/uk/smartphones/galaxy-s24-ultra/buy/01_S24Ultra-Group-KV_PC.jpg?imbypass=true',
    images: [
      'https://images.samsung.com/is/image/samsung/assets/uk/smartphones/galaxy-s24-ultra/buy/01_S24Ultra-Group-KV_PC.jpg?imbypass=true',
      'https://fdn2.gsmarena.com/imgroot/reviews/24/samsung-galaxy-s24-ultra/lifestyle/-1200w/gsmarena_001.jpg'
    ],
    backCameraMP: 200,
    frontCameraMP: 12,
    cameraCount: 4,
    description: 'Samsung Galaxy S24 Ultra — top-tier display and pro-grade cameras for creators.',
    cameraDescription: 'Versatile quad‑camera with excellent zoom, rich colors, and detailed photos in most conditions.',
    specs: { ram: '12 GB', battery: '5000 mAh', storage: '256 GB', screenSize: '6.8"', weight: '233 g', chargerType: 'USB-C (45W)', network: '5G' }

  },
  {
    id: '4',
    name: 'iPhone 15',
    brand: 'Apple',
    operatingSystem: 'iOS',
    price: 799,
    previousPrice: 799,
    currency: 'USD',
    imageUrl: 'https://m-cdn.phonearena.com/images/hub/396-wide-two_1200/Apple-iPhone-15-Pro-Max-release-date-price-and-features.jpg',
    images: [
      'https://m-cdn.phonearena.com/images/hub/396-wide-two_1200/Apple-iPhone-15-Pro-Max-release-date-price-and-features.jpg',
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-hero'
    ],
    backCameraMP: 48,
    frontCameraMP: 12,
    cameraCount: 2,
    description: 'iPhone 15 — balanced performance and battery life with core iOS features.',
    cameraDescription: 'Reliable dual camera with consistent results, accurate skin tones, and strong video quality.',
    specs: { ram: '6 GB', battery: '3279 mAh', storage: '128 GB', screenSize: '6.1"', weight: '171 g', chargerType: 'USB-C (20W)', network: '5G' }

  },
  {
    id: '5',
    name: 'Mate 60 Pro',
    brand: 'Huawei',
    operatingSystem: 'HarmonyOS',
    price: 899,
    previousPrice: 899,
    currency: 'USD',
    imageUrl: 'https://images-cdn.ubuy.com.gh/64f560dfe781272ceb3168ca-huawei-mate-60-pro-6-82-ltpo-oled.jpg',
    images: [
      'https://images-cdn.ubuy.com.gh/64f560dfe781272ceb3168ca-huawei-mate-60-pro-6-82-ltpo-oled.jpg',
      'https://fdn2.gsmarena.com/imgroot/news/23/07/huawei-mate-60-series-announced/lifestyle/-1200/gsmarena_001.jpg'
    ],
    backCameraMP: 50,
    frontCameraMP: 13,
    cameraCount: 3,
    description: 'Huawei Mate 60 Pro — high-end hardware with HarmonyOS and premium cameras.',
    cameraDescription: 'High-end camera system with great detail and impressive night shots, especially on the main sensor.',
    specs: { ram: '12 GB', battery: '4800 mAh', storage: '256 GB', screenSize: '6.8"', weight: '205 g', chargerType: 'USB-C (66W)', network: '5G' }

  },
  {
    id: '6',
    name: 'Nokia 2720 Flip',
    brand: 'Nokia',
    operatingSystem: 'KaiOS',
    price: 89,
    previousPrice: 99,
    currency: 'USD',
    imageUrl: 'https://images-cdn.ubuy.com.bd/64d5af73c0274716ce7c8961-brand-new-original-nokia-2720-flip.jpg',
    images: [
      'https://images-cdn.ubuy.com.bd/64d5af73c0274716ce7c8961-brand-new-original-nokia-2720-flip.jpg'
    ],
    backCameraMP: 2,
    frontCameraMP: 0.3,
    cameraCount: 1,
    description: 'Nokia 2720 Flip — simple flip phone with long battery life and essential features.',
    cameraDescription: 'Basic camera suitable only for quick snapshots in good lighting.',
    specs: { ram: '512 MB', battery: '1500 mAh', storage: '4 GB', screenSize: '2.8"', weight: '173 g', chargerType: 'Micro-USB (5W)', network: '4G' }

  },
  {
    id: '7',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    operatingSystem: 'Android',
    price: 799,
    previousPrice: 799,
    currency: 'USD',
    imageUrl: 'https://image01.oneplus.net/media/202405/28/b96848b7acd10dafde32203d12f6fea7.png?x-amz-process=image/format,webp/quality,Q_80',
    images: [
      'https://image01.oneplus.net/media/202405/28/b96848b7acd10dafde32203d12f6fea7.png?x-amz-process=image/format,webp/quality,Q_80',
      'https://fdn2.gsmarena.com/imgroot/reviews/24/oneplus-12/lifestyle/-1200/gsmarena_001.jpg'
    ],
    backCameraMP: 50,
    frontCameraMP: 16,
    cameraCount: 3,
    description: 'OnePlus 12 — fast performance, clean software, and strong value for money.',
    cameraDescription: 'Capable camera setup with good dynamic range and sharp photos, especially in daylight.',
    specs: { ram: '12 GB', battery: '5000 mAh', storage: '256 GB', screenSize: '6.7"', weight: '205 g', chargerType: 'USB-C (100W)', network: '5G' }

  },
  {
    id: '8',
    name: 'Galaxy Z Fold 5',
    brand: 'Samsung',
    operatingSystem: 'Android',
    price: 1799,
    previousPrice: 1799,
    currency: 'USD',
    imageUrl: 'https://images.samsung.com/is/image/samsung/assets/us/smartphones/galaxy-z-fold5/galaxy-z-fold5-ft02-kv_MO.jpg?$720_N_JPG$',
    images: [
      'https://images.samsung.com/is/image/samsung/assets/us/smartphones/galaxy-z-fold5/galaxy-z-fold5-ft02-kv_MO.jpg?$720_N_JPG$',
      'https://fdn2.gsmarena.com/imgroot/reviews/23/samsung-galaxy-z-fold5/lifestyle/-1200/gsmarena_001.jpg'
    ],
    backCameraMP: 50,
    frontCameraMP: 10,
    cameraCount: 3,
    description: 'Galaxy Z Fold 5 — foldable productivity device with a large inner display.',
    cameraDescription: 'Solid all‑round camera, though not as strong as Samsung’s Ultra line, with good versatility.',
    specs: { ram: '12 GB', battery: '4400 mAh', storage: '512 GB', screenSize: '7.6" (folded 6.2")', weight: '253 g', chargerType: 'USB-C (25W)', network: '5G' }

  },
  {
    id: '9',
    name: 'iPhone 14',
    brand: 'Apple',
    operatingSystem: 'iOS',
    price: 699,
    previousPrice: 729,
    currency: 'USD',
    imageUrl: 'https://i5.walmartimages.com/seo/Apple-iPhone-14-Pro-Max-A2651-128GB-Black-US-Model-Factory-Unlocked-Cell-Phone-Very-Good-Condition_e7c05cba-c79a-4a5b-8cd3-32dfccb0492b.b68890b6d20f95d85cf00130b77075b1.jpeg',
    images: [
      'https://i5.walmartimages.com/seo/Apple-iPhone-14-Pro-Max-A2651-128GB-Black-US-Model-Factory-Unlocked-Cell-Phone-Very-Good-Condition_e7c05cba-c79a-4a5b-8cd3-32dfccb0492b.b68890b6d20f95d85cf00130b77075b1.jpeg',
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-14-og-202209?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1662041707767'
    ],
    backCameraMP: 12,
    frontCameraMP: 12,
    cameraCount: 2,
    description: 'iPhone 14 — reliable everyday iPhone with solid camera performance.',
    cameraDescription: 'Consistent dual camera with good color accuracy and very reliable video.',
    specs: { ram: '6 GB', battery: '3279 mAh', storage: '128 GB', screenSize: '6.1"', weight: '172 g', chargerType: 'Lightning (20W)', network: '5G' }

  },
  {
    id: '10',
    name: 'P60 Pro',
    brand: 'Huawei',
    operatingSystem: 'HarmonyOS',
    price: 749,
    previousPrice: 749,
    currency: 'USD',
    imageUrl: 'https://ssscellular.co.za/wp-content/uploads/2023/05/1.jpg',
    images: [
      'https://ssscellular.co.za/wp-content/uploads/2023/05/1.jpg',
      'https://fdn2.gsmarena.com/imgroot/reviews/23/huawei-p60-pro/lifestyle/-1200/gsmarena_001.jpg'
    ],
    backCameraMP: 50,
    frontCameraMP: 32,
    cameraCount: 3,
    description: 'P60 Pro — capable flagship with a focus on imaging and battery life.',
    cameraDescription: 'Strong imaging focus with detailed photos and good portrait performance.',
    specs: { ram: '12 GB', battery: '4700 mAh', storage: '256 GB', screenSize: '6.67"', weight: '198 g', chargerType: 'USB-C (66W)', network: '4G' }

  },
  {
    id: '11',
    name: 'Nokia 8110 4G',
    brand: 'Nokia',
    operatingSystem: 'KaiOS',
    price: 79,
    previousPrice: 79,
    currency: 'USD',
    imageUrl: 'https://i.ebayimg.com/images/g/eoAAAOSw70Fhb5Js/s-l1200.webp',
    images: [
      'https://i.ebayimg.com/images/g/eoAAAOSw70Fhb5Js/s-l1200.webp'
    ],
    backCameraMP: 2,
    frontCameraMP: 0.3,
    cameraCount: 1,
    description: 'Nokia 8110 4G — classic design rebooted with 4G connectivity.',
    cameraDescription: 'Very basic camera that works best outdoors in bright light.',
    specs: { ram: '512 MB', battery: '1500 mAh', storage: '4 GB', screenSize: '2.4"', weight: '117 g', chargerType: 'Micro-USB (5W)', network: '4G' }

  },
  {
    id: '12',
    name: 'Galaxy Watch (phone)',
    brand: 'Samsung',
    operatingSystem: 'Tizen',
    price: 299,
    previousPrice: 329,
    currency: 'USD',
    imageUrl: 'https://i5.walmartimages.com/seo/Pre-Owned-Samsung-GALAXY-S10-128GB-512GB-SM-G973U1-All-Colors-Unlocked-Cell-Phones-Refurbished-Like-New_55af9673-a5aa-4383-9d6d-fcedac0c9792.abe8b5d247fe98cd94d46b31e2941e8e.jpeg',
    images: [
      'https://i5.walmartimages.com/seo/Pre-Owned-Samsung-GALAXY-S10-128GB-512GB-SM-G973U1-All-Colors-Unlocked-Cell-Phones-Refurbished-Like-New_55af9673-a5aa-4383-9d6d-fcedac0c9792.abe8b5d247fe98cd94d46b31e2941e8e.jpeg'
    ],
    backCameraMP: 12,
    frontCameraMP: 10,
    cameraCount: 1,
    description: 'Galaxy Watch (phone) — wearable with calling capabilities and fitness tracking.',
    cameraDescription: 'Limited or no dedicated camera; not meant for photography.',
    specs: { ram: '1 GB', battery: '247 mAh', storage: '8 GB', screenSize: '1.4"', weight: '63 g', chargerType: 'Magnetic dock', network: '4G' }

  },
  {
    id: '13',
    name: 'Xiaomi 14',
    brand: 'Xiaomi',
    operatingSystem: 'Android',
    price: 899,
    previousPrice: 899,
    currency: 'USD',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxcRKW_cESmewc8B9z-sXrjXlpbb-1vFauQA&s',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxcRKW_cESmewc8B9z-sXrjXlpbb-1vFauQA&s',
      'https://fdn2.gsmarena.com/imgroot/reviews/24/xiaomi-14/lifestyle/-1200/gsmarena_001.jpg'
    ],
    backCameraMP: 50,
    frontCameraMP: 32,
    cameraCount: 3,
    description: 'Xiaomi 14 — flagship specs with aggressive pricing and fast charging.',
    cameraDescription: 'Flagship-level camera with vibrant colors and strong detail, especially on the main sensor.',
    specs: { ram: '12 GB', battery: '4600 mAh', storage: '256 GB', screenSize: '6.3"', weight: '187 g', chargerType: 'USB-C (90W)', network: '5G' }

  },
  {
    id: '14',
    name: 'iPhone SE (3rd gen)',
    brand: 'Apple',
    operatingSystem: 'iOS',
    price: 429,
    previousPrice: 429,
    currency: 'USD',
    imageUrl: 'https://static0.srcdn.com/wordpress/wp-content/uploads/2022/03/Apple-iPhone-SE-3-sandwiched-between-iPhone-SE-gen-1-and-iPhone-13-Mini.jpg?w=1200&h=675&fit=crop',
    images: [
      'https://static0.srcdn.com/wordpress/wp-content/uploads/2022/03/Apple-iPhone-SE-3-sandwiched-between-iPhone-SE-gen-1-and-iPhone-13-Mini.jpg?w=1200&h=675&fit=crop'
    ],
    backCameraMP: 12,
    frontCameraMP: 7,
    cameraCount: 1,
    description: 'iPhone SE — compact and affordable iPhone with solid performance.',
    cameraDescription: 'Single camera that is good in daylight but weaker in low light compared to modern flagships.',
    specs: { ram: '4 GB', battery: '2018 mAh', storage: '64 GB', screenSize: '4.7"', weight: '144 g', chargerType: 'Lightning (20W)', network: '5G' }

  },
  {
    id: '15',
    name: 'Nova 12',
    brand: 'Huawei',
    operatingSystem: 'HarmonyOS',
    price: 549,
    previousPrice: 569,
    currency: 'USD',
    imageUrl: 'https://fdn2.gsmarena.com/vv/bigpic/huawei-nova-12.jpg',
    images: [
      'https://fdn2.gsmarena.com/vv/bigpic/huawei-nova-12.jpg'
    ],
    backCameraMP: 50,
    frontCameraMP: 32,
    cameraCount: 3,
    description: 'Nova 12 — mid-range phone with stylish design and capable cameras.',
    cameraDescription: 'Mid-range camera with pleasing colors and decent detail for everyday photos.',
    specs: { ram: '8 GB', battery: '4600 mAh', storage: '128 GB', screenSize: '6.5"', weight: '180 g', chargerType: 'USB-C (66W)', network: '4G' }

  },
  {
    id: '16',
    name: 'JioPhone Next',
    brand: 'Jio',
    operatingSystem: 'KaiOS',
    price: 74,
    previousPrice: 74,
    currency: 'USD',
    imageUrl: 'https://myjiostatic.cdn.jio.com/cms/assets/new-home/2-black.webp',
    images: [
      'https://myjiostatic.cdn.jio.com/cms/assets/new-home/2-black.webp'
    ],
    backCameraMP: 8,
    frontCameraMP: 5,
    cameraCount: 1,
    description: 'JioPhone Next — ultra-affordable smartphone for first-time users.',
    cameraDescription: 'Entry-level camera that delivers acceptable results only in good lighting.',
    specs: { ram: '2 GB', battery: '3500 mAh', storage: '32 GB', screenSize: '5.45"', weight: '195 g', chargerType: 'Micro-USB (5W)', network: '4G' }

  },
  {
    id: '17',
    name: 'Galaxy A54',
    brand: 'Samsung',
    operatingSystem: 'Android',
    price: 449,
    previousPrice: 449,
    currency: 'USD',
    imageUrl: 'https://m.media-amazon.com/images/I/51uirrYmBxL._AC_SL1500_.jpg',
    images: [
      'https://m.media-amazon.com/images/I/51uirrYmBxL._AC_SL1500_.jpg'
    ],
    backCameraMP: 50,
    frontCameraMP: 32,
    cameraCount: 3,
    description: 'Galaxy A54 — solid mid-range offering with clean software and cameras.',
    cameraDescription: 'Very good mid-range camera with stable performance and nice colors.',
    specs: { ram: '6 GB', battery: '5000 mAh', storage: '128 GB', screenSize: '6.4"', weight: '202 g', chargerType: 'USB-C (25W)', network: '5G' }

  },
  {
    id: '18',
    name: 'Pixel 8',
    brand: 'Google',
    operatingSystem: 'Android',
    price: 699,
    previousPrice: 699,
    currency: 'USD',
    imageUrl: 'https://m.media-amazon.com/images/I/71SfoZu9a3L._AC_SL1000__.jpg',
    images: [
      'https://m.media-amazon.com/images/I/71SfoZu9a3L._AC_SL1000__.jpg'
    ],
    backCameraMP: 50,
    frontCameraMP: 10,
    cameraCount: 2,
    description: 'Pixel 8 — compact flagship with Google AI features and excellent camera.',
    cameraDescription: 'Excellent camera with strong computational photography and natural-looking photos.',
    specs: { ram: '8 GB', battery: '4575 mAh', storage: '128 GB', screenSize: '6.2"', weight: '187 g', chargerType: 'USB-C (30W)', network: '5G' }

  },
  {
    id: '19',
    name: 'Nothing Phone (2)',
    brand: 'Nothing',
    operatingSystem: 'Android',
    price: 599,
    previousPrice: 599,
    currency: 'USD',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR3oamQ79uLc9mX1Uesrv6Hy5BEb5VgyG9Ug&s',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR3oamQ79uLc9mX1Uesrv6Hy5BEb5VgyG9Ug&s'
    ],
    backCameraMP: 50,
    frontCameraMP: 32,
    cameraCount: 2,
    description: 'Nothing Phone (2) — distinctive design and a unique user experience.',
    cameraDescription: 'Good everyday camera with balanced processing, though not quite at top flagship level.',
    specs: { ram: '12 GB', battery: '4700 mAh', storage: '256 GB', screenSize: '6.7"', weight: '201 g', chargerType: 'USB-C (45W)', network: '5G' }

  },
  {
    id: '20',
    name: 'Sony Xperia 1 V',
    brand: 'Sony',
    operatingSystem: 'Android',
    price: 1399,
    previousPrice: 1399,
    currency: 'USD',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtePYgPtZQPL7D2EF13QU1oYConWNBgBFNWg&s',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtePYgPtZQPL7D2EF13QU1oYConWNBgBFNWg&s'
    ],
    backCameraMP: 12,
    frontCameraMP: 12,
    cameraCount: 3,
    description: 'Sony Xperia 1 V — flagship aimed at enthusiasts and pro videographers.',
    cameraDescription: 'Pro-focused camera with lots of manual controls and excellent video options.',
    specs: { ram: '12 GB', battery: '5000 mAh', storage: '256 GB', screenSize: '6.5"', weight: '185 g', chargerType: 'USB-C (30W)', network: '5G' }

  },
  {
    id: '21',
    name: 'iPhone 15 Plus',
    brand: 'Apple',
    operatingSystem: 'iOS',
    price: 899,
    previousPrice: 899,
    currency: 'USD',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRimTdwR2zmciwi-5jLTOK33IWnfUmvskLg9w&s',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRimTdwR2zmciwi-5jLTOK33IWnfUmvskLg9w&s'
    ],
    backCameraMP: 48,
    frontCameraMP: 12,
    cameraCount: 2,
    description: 'iPhone 15 Plus — larger display with excellent battery life and iOS.',
    cameraDescription: 'Strong dual camera with great consistency, especially for portraits and video.',
    specs: { ram: '6 GB', battery: '4383 mAh', storage: '256 GB', screenSize: '6.7"', weight: '201 g', chargerType: 'USB-C (20W)', network: '5G' }

  },
  {
    id: '22',
    name: 'Fairphone 5',
    brand: 'Fairphone',
    operatingSystem: 'Android',
    price: 699,
    previousPrice: 699,
    currency: 'USD',
    imageUrl: 'https://image.coolblue.nl/max/700xauto/products/2190273',
    images: [
      'https://image.coolblue.nl/max/700xauto/products/2190273'
    ],
    backCameraMP: 50,
    frontCameraMP: 12,
    cameraCount: 2,
    description: 'Fairphone 5 — ethically sourced modular phone focused on repairability.',
    cameraDescription: 'Decent camera for casual use, though not on par with mainstream flagships.',
    specs: { ram: '8 GB', battery: '4500 mAh', storage: '128 GB', screenSize: '6.3"', weight: '189 g', chargerType: 'USB-C (30W)', network: '5G' }

  },
  {
    id: '23',
    name: 'Librem 5',
    brand: 'Purism',
    operatingSystem: 'Other',
    price: 899,
    previousPrice: 899,
    currency: 'USD',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgJ0rzRWGII52yktFiFRnDXyZU4OYbVJDAHQ&s',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgJ0rzRWGII52yktFiFRnDXyZU4OYbVJDAHQ&s'
    ],
    backCameraMP: 8,
    frontCameraMP: 5,
    cameraCount: 1,
    description: 'Librem 5 — privacy-focused phone with open-source software.',
    cameraDescription: 'Functional camera, but image quality takes a back seat to privacy features.',
    specs: { ram: '3 GB', battery: '4500 mAh', storage: '32 GB', screenSize: '5.7"', weight: '250 g', chargerType: 'USB-C (10W)', network: '4G' }

  },
  {
    id: '24',
    name: 'PinePhone Pro',
    brand: 'Pine64',
    operatingSystem: 'Other',
    price: 399,
    previousPrice: 399,
    currency: 'USD',
    imageUrl: 'https://pine64.org/devices/images/pinephone_pro.png',
    images: [
      'https://pine64.org/devices/images/pinephone_pro.png'
    ],
    backCameraMP: 13,
    frontCameraMP: 5,
    cameraCount: 1,
    description: 'PinePhone Pro — developer-friendly device for open-source mobile projects.',
    cameraDescription: 'Basic camera mainly suitable for testing and casual snapshots.',
    specs: { ram: '4 GB', battery: '6000 mAh', storage: '128 GB', screenSize: '6.0"', weight: '240 g', chargerType: 'USB-C (15W)', network: '4G' }

  },
];







