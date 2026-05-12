import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'p1', name: 'MacBook Pro 16" M3 Max', slug: 'macbook-pro-16-m3-max',
    description: 'The most powerful MacBook ever with M3 Max chip, 36GB unified memory, and stunning Liquid Retina XDR display. Perfect for professionals who demand the best.',
    shortDescription: 'M3 Max chip, 36GB RAM, 1TB SSD',
    price: 349999, originalPrice: 399999,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&h=400&fit=crop'],
    category: 'Laptops', categorySlug: 'laptops', brand: 'Apple',
    specifications: { Processor: 'Apple M3 Max', RAM: '36GB Unified', Storage: '1TB SSD', Display: '16.2" Liquid Retina XDR', Battery: '22 hours' },
    stock: 15, rating: 4.9, reviewCount: 234, isFeatured: true, isNew: true, isTrending: true,
    tags: ['laptop','apple','macbook','professional'], createdAt: '2024-12-01',
  },
  {
    id: 'p2', name: 'Samsung Galaxy S24 Ultra', slug: 'samsung-galaxy-s24-ultra',
    description: 'Galaxy AI is here. The ultimate smartphone with built-in AI features, 200MP camera, and titanium frame.',
    shortDescription: 'Snapdragon 8 Gen 3, 200MP Camera, S Pen',
    price: 154999, originalPrice: 169999,
    images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&h=400&fit=crop'],
    category: 'Smartphones', categorySlug: 'smartphones', brand: 'Samsung',
    specifications: { Processor: 'Snapdragon 8 Gen 3', RAM: '12GB', Storage: '512GB', Display: '6.8" Dynamic AMOLED 2X', Battery: '5000mAh' },
    stock: 30, rating: 4.8, reviewCount: 567, isFeatured: true, isNew: true, isTrending: true,
    tags: ['smartphone','samsung','galaxy','ai'], createdAt: '2024-11-15',
  },
  {
    id: 'p3', name: 'Sony WH-1000XM5', slug: 'sony-wh-1000xm5',
    description: 'Industry-leading noise cancellation with Auto NC Optimizer, crystal clear hands-free calling, and up to 30 hours battery life.',
    shortDescription: 'ANC, 30hr Battery, Hi-Res Audio',
    price: 34999, originalPrice: 42999,
    images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&h=400&fit=crop'],
    category: 'Accessories', categorySlug: 'accessories', brand: 'Sony',
    specifications: { Driver: '30mm', 'Noise Cancellation': 'Auto NC Optimizer', Battery: '30 hours', Weight: '250g', Connectivity: 'Bluetooth 5.3' },
    stock: 50, rating: 4.7, reviewCount: 892, isFeatured: true, isNew: false, isTrending: true,
    tags: ['headphones','sony','noise-cancelling','wireless'], createdAt: '2024-10-20',
  },
  {
    id: 'p4', name: 'Dell XPS 15', slug: 'dell-xps-15',
    description: 'Stunning InfinityEdge display with Intel 13th Gen processor. Ultra-thin design for the modern professional.',
    shortDescription: 'Intel i7-13700H, 16GB, 512GB SSD',
    price: 189999, originalPrice: 219999,
    images: ['https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&h=400&fit=crop'],
    category: 'Laptops', categorySlug: 'laptops', brand: 'Dell',
    specifications: { Processor: 'Intel i7-13700H', RAM: '16GB DDR5', Storage: '512GB NVMe SSD', Display: '15.6" OLED 3.5K', Battery: '13 hours' },
    stock: 20, rating: 4.6, reviewCount: 345, isFeatured: true, isNew: false, isTrending: false,
    tags: ['laptop','dell','xps','professional'], createdAt: '2024-09-10',
  },
  {
    id: 'p5', name: 'iPhone 15 Pro Max', slug: 'iphone-15-pro-max',
    description: 'Titanium design. A17 Pro chip. The most powerful iPhone ever with 5x optical zoom and Action button.',
    shortDescription: 'A17 Pro, 256GB, Titanium',
    price: 179999, originalPrice: 194999,
    images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=400&fit=crop'],
    category: 'Smartphones', categorySlug: 'smartphones', brand: 'Apple',
    specifications: { Processor: 'A17 Pro', RAM: '8GB', Storage: '256GB', Display: '6.7" Super Retina XDR', Battery: '4441mAh' },
    stock: 25, rating: 4.8, reviewCount: 1203, isFeatured: true, isNew: true, isTrending: true,
    tags: ['smartphone','apple','iphone','titanium'], createdAt: '2024-11-01',
  },
  {
    id: 'p6', name: 'PlayStation 5 Slim', slug: 'playstation-5-slim',
    description: 'Smaller, sleeker PS5 with 1TB SSD. Experience lightning-fast loading, haptic feedback, and adaptive triggers.',
    shortDescription: '1TB SSD, DualSense, 4K Gaming',
    price: 62999, originalPrice: 69999,
    images: ['https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&h=400&fit=crop'],
    category: 'Gaming & VR', categorySlug: 'gaming-vr', brand: 'Sony',
    specifications: { CPU: 'AMD Zen 2 8-core', GPU: 'AMD RDNA 2', Storage: '1TB SSD', Resolution: 'Up to 4K 120fps', 'Disc Drive': 'Yes' },
    stock: 10, rating: 4.9, reviewCount: 2045, isFeatured: true, isNew: false, isTrending: true,
    tags: ['gaming','console','playstation','sony'], createdAt: '2024-08-15',
  },
  {
    id: 'p7', name: 'Canon EOS R6 Mark II', slug: 'canon-eos-r6-mark-ii',
    description: 'Full-frame mirrorless camera with 24.2MP sensor, 40fps burst shooting, and 6K RAW video recording.',
    shortDescription: '24.2MP, 40fps, 6K Video',
    price: 249999, originalPrice: 279999,
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=400&fit=crop'],
    category: 'Cameras', categorySlug: 'cameras', brand: 'Canon',
    specifications: { Sensor: '24.2MP Full Frame CMOS', ISO: '100-102400', 'Burst Speed': '40fps', Video: '6K 60p RAW', 'Image Stabilization': '8 stops IBIS' },
    stock: 8, rating: 4.7, reviewCount: 189, isFeatured: false, isNew: true, isTrending: false,
    tags: ['camera','canon','mirrorless','photography'], createdAt: '2024-10-05',
  },
  {
    id: 'p8', name: 'JBL Charge 5', slug: 'jbl-charge-5',
    description: 'Portable Bluetooth speaker with powerful JBL Original Pro Sound, IP67 waterproof, and 20 hours playtime.',
    shortDescription: 'IP67, 20hr Battery, Powerbank',
    price: 15999, originalPrice: 19999,
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&h=400&fit=crop'],
    category: 'Audio', categorySlug: 'audio', brand: 'JBL',
    specifications: { Driver: '52mm x 70mm racetrack + tweeter', Power: '30W', Battery: '20 hours', Waterproof: 'IP67', Weight: '960g' },
    stock: 40, rating: 4.6, reviewCount: 1567, isFeatured: false, isNew: false, isTrending: true,
    tags: ['speaker','jbl','bluetooth','portable'], createdAt: '2024-07-20',
  },
  {
    id: 'p9', name: 'ASUS ROG Strix G16', slug: 'asus-rog-strix-g16',
    description: 'Gaming laptop with RTX 4070 graphics, Intel i9 processor, 240Hz display, and per-key RGB keyboard.',
    shortDescription: 'RTX 4070, i9-13980HX, 240Hz',
    price: 229999, originalPrice: 259999,
    images: ['https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600&h=400&fit=crop'],
    category: 'Laptops', categorySlug: 'laptops', brand: 'Asus',
    specifications: { Processor: 'Intel i9-13980HX', GPU: 'RTX 4070 8GB', RAM: '32GB DDR5', Display: '16" QHD 240Hz', Storage: '1TB PCIe 4.0' },
    stock: 12, rating: 4.7, reviewCount: 423, isFeatured: true, isNew: true, isTrending: true,
    tags: ['laptop','gaming','asus','rog'], createdAt: '2024-11-20',
  },
  {
    id: 'p10', name: 'Xiaomi 14 Pro', slug: 'xiaomi-14-pro',
    description: 'Leica-tuned triple camera, Snapdragon 8 Gen 3, and 120W HyperCharge. Flagship killer at its best.',
    shortDescription: 'Leica Camera, SD 8 Gen 3, 120W',
    price: 89999, originalPrice: 99999,
    images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop'],
    category: 'Smartphones', categorySlug: 'smartphones', brand: 'Xiaomi',
    specifications: { Processor: 'Snapdragon 8 Gen 3', RAM: '12GB', Storage: '256GB', Display: '6.73" LTPO AMOLED', Camera: '50MP Leica Triple' },
    stock: 35, rating: 4.5, reviewCount: 312, isFeatured: false, isNew: true, isTrending: true,
    tags: ['smartphone','xiaomi','leica','flagship'], createdAt: '2024-12-05',
  },
  {
    id: 'p11', name: 'Logitech MX Master 3S', slug: 'logitech-mx-master-3s',
    description: 'Advanced wireless mouse with MagSpeed scroll, ergonomic design, and multi-device connectivity.',
    shortDescription: 'MagSpeed Scroll, 8K DPI, USB-C',
    price: 10999, originalPrice: 12999,
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&h=400&fit=crop'],
    category: 'Accessories', categorySlug: 'accessories', brand: 'Logitech',
    specifications: { Sensor: '8000 DPI Darkfield', Battery: '70 days', Connectivity: 'Bluetooth + USB', Buttons: '7 programmable', Weight: '141g' },
    stock: 60, rating: 4.8, reviewCount: 2134, isFeatured: false, isNew: false, isTrending: true,
    tags: ['mouse','logitech','wireless','ergonomic'], createdAt: '2024-06-15',
  },
  {
    id: 'p12', name: 'Samsung 990 Pro 2TB SSD', slug: 'samsung-990-pro-2tb',
    description: 'PCIe 4.0 NVMe M.2 SSD with up to 7,450 MB/s read speeds. Built for gamers and creative professionals.',
    shortDescription: '7450MB/s, NVMe, 5yr Warranty',
    price: 22999, originalPrice: 27999,
    images: ['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1628557044797-f21a177c37ec?w=600&h=400&fit=crop'],
    category: 'Storage', categorySlug: 'storage', brand: 'Samsung',
    specifications: { Capacity: '2TB', Interface: 'PCIe 4.0 x4 NVMe', 'Read Speed': '7,450 MB/s', 'Write Speed': '6,900 MB/s', Endurance: '2,400 TBW' },
    stock: 45, rating: 4.9, reviewCount: 876, isFeatured: false, isNew: false, isTrending: false,
    tags: ['ssd','samsung','storage','nvme'], createdAt: '2024-05-10',
  },
  {
    id: 'p13', name: 'Razer BlackWidow V4 Pro', slug: 'razer-blackwidow-v4-pro',
    description: 'Premium mechanical gaming keyboard with Razer Green switches, RGB Chroma, and magnetic wrist rest.',
    shortDescription: 'Green Switches, RGB, Wrist Rest',
    price: 24999, originalPrice: 29999,
    images: ['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&h=400&fit=crop'],
    category: 'Accessories', categorySlug: 'accessories', brand: 'Razer',
    specifications: { 'Switch Type': 'Razer Green Mechanical', Layout: 'Full-size', Backlight: 'Razer Chroma RGB', 'Polling Rate': '8000Hz', 'Wrist Rest': 'Magnetic Leatherette' },
    stock: 25, rating: 4.6, reviewCount: 534, isFeatured: false, isNew: true, isTrending: false,
    tags: ['keyboard','razer','mechanical','gaming'], createdAt: '2024-10-30',
  },
  {
    id: 'p14', name: 'Bose QuietComfort Ultra Earbuds', slug: 'bose-qc-ultra-earbuds',
    description: 'Immersive audio with spatial sound, world-class noise cancellation, and CustomTune technology.',
    shortDescription: 'Spatial Audio, ANC, 6hr Battery',
    price: 29999, originalPrice: 34999,
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&h=400&fit=crop'],
    category: 'Audio', categorySlug: 'audio', brand: 'Bose',
    specifications: { 'Driver Size': '9.3mm', ANC: 'World-class', Battery: '6hrs (24hrs with case)', Waterproof: 'IPX4', 'Spatial Audio': 'Bose Immersive Audio' },
    stock: 30, rating: 4.7, reviewCount: 678, isFeatured: true, isNew: true, isTrending: false,
    tags: ['earbuds','bose','anc','wireless'], createdAt: '2024-11-25',
  },
  {
    id: 'p15', name: 'TP-Link Archer AXE75', slug: 'tp-link-archer-axe75',
    description: 'Wi-Fi 6E tri-band router with 5400Mbps speeds, HomeShield security, and OFDMA technology.',
    shortDescription: 'Wi-Fi 6E, 5400Mbps, Tri-Band',
    price: 14999, originalPrice: 18999,
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=600&h=400&fit=crop'],
    category: 'Networking', categorySlug: 'networking', brand: 'Asus',
    specifications: { Standard: 'Wi-Fi 6E (802.11ax)', Speed: '5400Mbps', Bands: 'Tri-Band', Ports: '1x 2.5G + 4x Gigabit', Coverage: 'Up to 2500 sq ft' },
    stock: 20, rating: 4.4, reviewCount: 234, isFeatured: false, isNew: false, isTrending: false,
    tags: ['router','wifi','networking','wifi6e'], createdAt: '2024-08-01',
  },
  {
    id: 'p16', name: 'Lenovo ThinkPad X1 Carbon Gen 11', slug: 'lenovo-thinkpad-x1-carbon',
    description: 'Ultralight business laptop with Intel vPro, 14" 2.8K OLED display, and legendary ThinkPad keyboard.',
    shortDescription: 'i7 vPro, 2.8K OLED, 1.12kg',
    price: 209999, originalPrice: 239999,
    images: ['https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&h=400&fit=crop'],
    category: 'Laptops', categorySlug: 'laptops', brand: 'Lenovo',
    specifications: { Processor: 'Intel i7-1365U vPro', RAM: '16GB LPDDR5', Storage: '512GB SSD', Display: '14" 2.8K OLED', Weight: '1.12kg' },
    stock: 18, rating: 4.7, reviewCount: 456, isFeatured: true, isNew: false, isTrending: false,
    tags: ['laptop','lenovo','thinkpad','business'], createdAt: '2024-09-25',
  },
  {
    id: 'p17', name: 'OnePlus 12', slug: 'oneplus-12',
    description: 'Flagship performance with Snapdragon 8 Gen 3, Hasselblad camera, and 100W SUPERVOOC charging.',
    shortDescription: 'SD 8 Gen 3, Hasselblad, 100W',
    price: 74999, originalPrice: 84999,
    images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&h=400&fit=crop'],
    category: 'Smartphones', categorySlug: 'smartphones', brand: 'OnePlus',
    specifications: { Processor: 'Snapdragon 8 Gen 3', RAM: '16GB', Storage: '256GB', Display: '6.82" LTPO AMOLED 120Hz', Charging: '100W SUPERVOOC' },
    stock: 28, rating: 4.6, reviewCount: 567, isFeatured: false, isNew: true, isTrending: true,
    tags: ['smartphone','oneplus','hasselblad','fast-charging'], createdAt: '2024-12-10',
  },
  {
    id: 'p18', name: 'Nikon Z8', slug: 'nikon-z8',
    description: 'Full-frame flagship mirrorless with 45.7MP stacked CMOS sensor, 120fps burst, and 8K video.',
    shortDescription: '45.7MP, 120fps, 8K Video',
    price: 399999, originalPrice: 449999,
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=400&fit=crop'],
    category: 'Cameras', categorySlug: 'cameras', brand: 'Nikon',
    specifications: { Sensor: '45.7MP Stacked CMOS', ISO: '64-25600', 'Burst Speed': '120fps (JPEG)', Video: '8K 30p / 4K 120p', 'Image Stabilization': '6 stops IBIS' },
    stock: 5, rating: 4.9, reviewCount: 123, isFeatured: true, isNew: true, isTrending: false,
    tags: ['camera','nikon','mirrorless','flagship'], createdAt: '2024-11-10',
  },
  {
    id: 'p19', name: 'Meta Quest 3', slug: 'meta-quest-3',
    description: 'Next-gen mixed reality headset with Snapdragon XR2 Gen 2, full-color passthrough, and 4K+ display.',
    shortDescription: 'Mixed Reality, 128GB, 4K+',
    price: 54999, originalPrice: 59999,
    images: ['https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600&h=400&fit=crop'],
    category: 'Gaming & VR', categorySlug: 'gaming-vr', brand: 'Sony',
    specifications: { Processor: 'Snapdragon XR2 Gen 2', Storage: '128GB', Display: '4K+ Infinite Display', Passthrough: 'Full Color', Controllers: 'Touch Plus' },
    stock: 15, rating: 4.5, reviewCount: 890, isFeatured: false, isNew: true, isTrending: true,
    tags: ['vr','meta','quest','mixed-reality'], createdAt: '2024-10-15',
  },
  {
    id: 'p20', name: 'HP Spectre x360 14', slug: 'hp-spectre-x360-14',
    description: '2-in-1 convertible with Intel Evo platform, 2.8K OLED touch display, and gem-cut design.',
    shortDescription: 'Intel Evo, 2.8K OLED, 2-in-1',
    price: 179999, originalPrice: 199999,
    images: ['https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&h=400&fit=crop','https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop'],
    category: 'Laptops', categorySlug: 'laptops', brand: 'HP',
    specifications: { Processor: 'Intel i7-1355U Evo', RAM: '16GB LPDDR5', Storage: '1TB SSD', Display: '14" 2.8K OLED Touch', Battery: '17 hours' },
    stock: 14, rating: 4.6, reviewCount: 298, isFeatured: false, isNew: false, isTrending: false,
    tags: ['laptop','hp','spectre','2-in-1','convertible'], createdAt: '2024-09-15',
  },
];

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getTrendingProducts(): Product[] {
  return products.filter((p) => p.isTrending);
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
  );
}

export function formatPrice(price: number): string {
  return '৳' + price.toLocaleString('en-BD');
}
