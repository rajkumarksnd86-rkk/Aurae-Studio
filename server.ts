import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_PRODUCTS, DEFAULT_STORE_SETTINGS, INITIAL_ORDERS } from './src/data/initialCatalog.js';
import { Product, Order, StoreSettings } from './src/types.js';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Mutable in-memory database store initialized with seeds
let productsDb: Product[] = [...INITIAL_PRODUCTS];
let ordersDb: Order[] = [...INITIAL_ORDERS];
let settingsDb: StoreSettings = { ...DEFAULT_STORE_SETTINGS };

// Gemini AI client initialization
const getGenAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set. AI Sales Agent will fall back to smart search match.');
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
};

// --- API ROUTES ---

// 1. Get Products (with Search & Filters)
app.get('/api/products', (req, res) => {
  try {
    const { category, metal, gemstone, purity, occasion, minPrice, maxPrice, search, inStockOnly, sortBy } = req.query;

    let filtered = [...productsDb];

    if (search && typeof search === 'string') {
      const q = search.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.metal.toLowerCase().includes(q) ||
        p.gemstone.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    }

    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (metal && metal !== 'All') {
      filtered = filtered.filter(p => p.metal === metal);
    }

    if (gemstone && gemstone !== 'All') {
      filtered = filtered.filter(p => p.gemstone === gemstone);
    }

    if (purity && purity !== 'All') {
      filtered = filtered.filter(p => p.purity === purity);
    }

    if (occasion && occasion !== 'All') {
      filtered = filtered.filter(p => p.occasion === occasion);
    }

    if (minPrice) {
      filtered = filtered.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter(p => p.price <= Number(maxPrice));
    }

    if (inStockOnly === 'true') {
      filtered = filtered.filter(p => p.stock > 0);
    }

    // Sort
    if (sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      // 'featured'
      filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    res.json({ products: filtered, total: filtered.length });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to fetch products' });
  }
});

// 2. Get Product details by ID
app.get('/api/products/:id', (req, res) => {
  const product = productsDb.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// 3. Admin: Add Product
app.post('/api/products', (req, res) => {
  try {
    const newProductData: Partial<Product> = req.body;
    if (!newProductData.title || !newProductData.price || !newProductData.category) {
      return res.status(400).json({ error: 'Title, price, and category are required' });
    }

    const newProduct: Product = {
      id: `aur-${Date.now().toString().slice(-4)}`,
      title: newProductData.title,
      category: newProductData.category || 'Rings',
      price: Number(newProductData.price),
      metal: newProductData.metal || '18K Yellow Gold',
      purity: newProductData.purity || '18K',
      gemstone: newProductData.gemstone || 'None',
      occasion: newProductData.occasion || 'Everyday Luxury',
      stock: Number(newProductData.stock) || 10,
      sku: newProductData.sku || `AUR-SKU-${Math.floor(100 + Math.random() * 900)}`,
      rating: 5.0,
      reviewsCount: 1,
      images: newProductData.images && newProductData.images.length > 0
        ? newProductData.images
        : ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800'],
      description: newProductData.description || 'Exquisite luxury jewelry piece from Aurae Studio.',
      specifications: newProductData.specifications || {
        metalWeight: '3.5 grams',
        certification: 'BIS Hallmarked'
      },
      isFeatured: !!newProductData.isFeatured,
      isNewArrival: !!newProductData.isNewArrival,
      isBestseller: !!newProductData.isBestseller,
      createdAt: new Date().toISOString()
    };

    productsDb.unshift(newProduct);
    res.status(201).json(newProduct);
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to create product' });
  }
});

// 4. Admin: Edit Product
app.put('/api/products/:id', (req, res) => {
  const index = productsDb.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const updatedProduct = {
    ...productsDb[index],
    ...req.body,
    price: Number(req.body.price ?? productsDb[index].price),
    stock: Number(req.body.stock ?? productsDb[index].stock)
  };

  productsDb[index] = updatedProduct;
  res.json(updatedProduct);
});

// 5. Admin: Delete Product
app.delete('/api/products/:id', (req, res) => {
  const initialLen = productsDb.length;
  productsDb = productsDb.filter(p => p.id !== req.params.id);
  if (productsDb.length === initialLen) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json({ success: true, message: 'Product removed' });
});

// 6. Get Orders
app.get('/api/orders', (req, res) => {
  const email = req.query.email as string;
  if (email) {
    const customerOrders = ordersDb.filter(o => o.customer.email.toLowerCase() === email.toLowerCase());
    return res.json(customerOrders);
  }
  res.json(ordersDb);
});

// 7. Customer: Checkout / Place Order & Trigger Email Notification
app.post('/api/orders', (req, res) => {
  try {
    const { customer, items, paymentMethod, currency = 'INR', notes } = req.body;

    if (!customer || !customer.name || !customer.email || !customer.phone || !customer.address) {
      return res.status(400).json({ error: 'Customer contact and shipping details are required' });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    let subtotal = 0;
    const validatedItems = items.map((item: any) => {
      const p = productsDb.find(prod => prod.id === item.productId);
      const price = p ? p.price : item.price || 10000;
      const qty = item.quantity || 1;
      subtotal += price * qty;

      // Update product inventory
      if (p && p.stock >= qty) {
        p.stock -= qty;
      }

      return {
        productId: item.productId,
        title: item.title || p?.title || 'Luxury Jewellery Item',
        price,
        quantity: qty,
        image: item.image || p?.images[0] || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e',
        selectedSize: item.selectedSize || 'Standard',
        metal: item.metal || p?.metal || '18K Gold'
      };
    });

    const tax = Math.round(subtotal * (settingsDb.taxPercentage / 100));
    const shipping = subtotal >= settingsDb.freeShippingThreshold ? 0 : 500;
    const totalAmount = subtotal + tax + shipping;

    const newOrder: Order = {
      id: `AUR-ORD-${Math.floor(8000 + Math.random() * 2000)}`,
      customer,
      items: validatedItems,
      subtotal,
      tax,
      shipping,
      totalAmount,
      currency: currency || 'INR',
      paymentMethod: paymentMethod || 'upi',
      paymentStatus: paymentMethod === 'cod' ? 'cod_pending' : 'paid',
      status: 'Processing',
      createdAt: new Date().toISOString(),
      trackingNumber: `AURA-SHIP-${Math.floor(100000 + Math.random() * 900000)}`,
      notes
    };

    ordersDb.unshift(newOrder);

    // Simulated Transactional Email Notification to Store Owner
    console.log(`
    ===============================================================
    [TRANSACTIONAL EMAIL TRIGGERED TO STORE OWNER: ${settingsDb.ownerNotificationEmail}]
    ---------------------------------------------------------------
    Subject: 🛍️ New Confirmed Order #${newOrder.id} - Aurae Studio
    Customer: ${customer.name} (${customer.email} | ${customer.phone})
    Shipping Address: ${customer.address}, ${customer.city}, ${customer.state} ${customer.pincode}
    Payment Method: ${newOrder.paymentMethod.toUpperCase()} | Status: ${newOrder.paymentStatus}
    Order Items:
    ${newOrder.items.map(i => ` - ${i.title} x${i.quantity} @ ₹${i.price.toLocaleString()} (${i.metal})`).join('\n')}
    ---------------------------------------------------------------
    Subtotal: ₹${subtotal.toLocaleString()}
    Tax (${settingsDb.taxPercentage}%): ₹${tax.toLocaleString()}
    Shipping: ${shipping === 0 ? 'FREE' : `₹${shipping}`}
    TOTAL AMOUNT: ₹${totalAmount.toLocaleString()}
    ===============================================================
    `);

    res.status(201).json({
      success: true,
      order: newOrder,
      emailNotificationSent: true,
      notifiedEmail: settingsDb.ownerNotificationEmail
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to place order' });
  }
});

// 8. Admin: Update Order Status
app.put('/api/orders/:id/status', (req, res) => {
  const { status, trackingNumber } = req.body;
  const order = ordersDb.find(o => o.id === req.params.id);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  if (status) order.status = status;
  if (trackingNumber) order.trackingNumber = trackingNumber;

  res.json(order);
});

// 9. Store Settings Endpoints
app.get('/api/admin/settings', (_req, res) => {
  res.json(settingsDb);
});

app.put('/api/admin/settings', (req, res) => {
  settingsDb = {
    ...settingsDb,
    ...req.body
  };
  res.json(settingsDb);
});

// 10. AI Sales Agent Route (Aurae AI Concierge powered by Gemini)
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message text is required' });
    }

    const ai = getGenAIClient();

    // Prepare live catalog metadata summary for grounding
    const catalogSummary = productsDb.map(p => ({
      id: p.id,
      title: p.title,
      category: p.category,
      priceInINR: p.price,
      metal: p.metal,
      gemstone: p.gemstone,
      purity: p.purity,
      occasion: p.occasion,
      stock: p.stock,
      description: p.description,
      specifications: p.specifications
    }));

    if (!ai) {
      // Fallback matching when API key is missing or invalid
      const query = message.toLowerCase();
      const matched = productsDb.filter(p =>
        query.includes(p.category.toLowerCase()) ||
        query.includes(p.metal.toLowerCase()) ||
        query.includes(p.gemstone.toLowerCase()) ||
        query.includes(p.occasion.toLowerCase()) ||
        p.title.toLowerCase().includes(query)
      ).slice(0, 3);

      return res.json({
        text: `Welcome to Aurae Studio! I can certainly assist you with our handcrafted high jewellery collection. ${matched.length > 0 ? 'Here are pieces matching your inquiry:' : 'Explore our collection of 18K solid gold, platinum, and certified diamond jewelry below.'}`,
        recommendedProducts: matched.length > 0 ? matched : productsDb.slice(0, 3),
        quickActions: [
          { label: 'View All Rings', action: 'filter_category', payload: 'Rings' },
          { label: 'View Necklaces', action: 'filter_category', payload: 'Necklaces' },
          { label: '18K Gold Bestsellers', action: 'filter_category', payload: 'All' }
        ]
      });
    }

    const systemPrompt = `You are "Aurae AI Concierge", an elite, articulate, warm, and sophisticated personal jewelry advisor for "Aurae Studio" (a high-end luxury e-commerce jewelry brand).
    Your goal is to guide customers, offer tailored styling advice, help choose engagement rings or anniversary gifts, explain gold purity and gemstones, and recommend exact items from the live catalog.

    CURRENT LIVE CATALOG DATA AT AURAE STUDIO:
    ${JSON.stringify(catalogSummary, null, 2)}

    STORE POLICIES & INFO:
    - Gold / Metal Purity: 18K Solid Gold, 14K Gold, 925 Sterling Silver, 950 Platinum. All gold is BIS Hallmarked.
    - Diamonds: Conflict-free, SGL / IGI certified round brilliant and fancy cuts (VVS / E-F Color).
    - Shipping: Free Express Insured Shipping on orders over ₹30,000 across India & Global Express delivery.
    - Payments: Credit/Debit Cards, UPI (GPay/PhonePe), Net Banking, Cash on Delivery (COD).
    - Return Policy: 15-day complimentary returns & 100% lifetime exchange policy.

    RESPONSE RULES:
    1. Provide a polite, helpful, and concise response in 2-4 sentences.
    2. When customer asks for recommendations, select 1 to 3 relevant products from the live catalog. Include their exact product 'id' in a JSON array inside your response block formatted as:
       RECOMMENDED_IDS: ["aur-001", "aur-002"]
    3. Always keep tone refined, polite, and luxury-focused.
    `;

    const chatInput = `${systemPrompt}\n\nUser Question: ${message}`;

    const geminiResponse = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: chatInput,
      config: {
        temperature: 0.7
      }
    });

    const fullText = geminiResponse.text || 'I would be delighted to assist you in discovering the perfect piece from Aurae Studio.';

    // Extract RECOMMENDED_IDS if present
    let recommendedProducts: Product[] = [];
    const idMatch = fullText.match(/RECOMMENDED_IDS:\s*\[(.*?)\]/s);

    if (idMatch && idMatch[1]) {
      try {
        const rawIdsStr = `[${idMatch[1]}]`;
        const ids: string[] = JSON.parse(rawIdsStr);
        recommendedProducts = productsDb.filter(p => ids.includes(p.id));
      } catch (e) {
        // Fallback regex match for aur-xxx
        const matches = (fullText.match(/aur-\d{3}/g) || []) as string[];
        recommendedProducts = productsDb.filter(p => matches.includes(p.id));
      }
    } else {
      // Smart fallback keyword matching if model didn't explicitly output JSON block
      const q = message.toLowerCase();
      recommendedProducts = productsDb.filter(p =>
        q.includes(p.category.toLowerCase()) ||
        q.includes(p.metal.toLowerCase()) ||
        q.includes(p.gemstone.toLowerCase()) ||
        q.includes(p.occasion.toLowerCase())
      ).slice(0, 3);
    }

    // Clean text by stripping out the raw RECOMMENDED_IDS tag if rendered
    const cleanText = fullText.replace(/RECOMMENDED_IDS:\s*\[(.*?)\]/gs, '').trim();

    // Default quick action recommendations
    const quickActions = [
      { label: 'View Engagement Rings', action: 'filter_category' as const, payload: 'Rings' },
      { label: 'Explore Necklaces', action: 'filter_category' as const, payload: 'Necklaces' },
      { label: 'Solitaire Diamonds', action: 'filter_category' as const, payload: 'All' }
    ];

    res.json({
      text: cleanText,
      recommendedProducts,
      quickActions
    });
  } catch (err: any) {
    console.error('Error in AI Chat agent:', err);
    res.status(500).json({
      text: 'I apologize, I am temporarily having trouble accessing live recommendations. Please explore our categories directly or try asking again.',
      recommendedProducts: productsDb.slice(0, 2),
      error: err.message
    });
  }
});

// --- VITE MIDDLEWARE & STATIC SERVING ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✨ Aurae Studio server running on http://localhost:${PORT}`);
  });
}

startServer();
