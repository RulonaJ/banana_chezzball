const DB_KEYS = {
  products: 'chezzball_products',
  users: 'chezzball_users',
  orders: 'chezzball_orders',
};

const FLAVOR_IMAGE_MAP = {
  Cheese: '/Chezz Ball/Cheesy Chezz Ball.png',
  Choco: '/Chezz Ball/Choco Chezz Ball.png',
  'Sour Cream': '/Chezz Ball/Sour Cream Ball.png',
  'Chili BBQ': '/Chezz Ball/Chili BBQ Chezz Ball.png',
};

const FLAVOR_THEME_MAP = {
  Cheese: 'cheese',
  Choco: 'choco',
  'Sour Cream': 'sour',
  'Chili BBQ': 'bbq',
};

const SIZE_OPTIONS = [
  { size: 'Small', pieces: 10, price: 59 },
  { size: 'Medium', pieces: 15, price: 89 },
  { size: 'Large', pieces: 35, price: 199 },
];

const FLAVOR_DETAILS = {
  Cheese: {
    baseName: 'Cheesy Chezz Ball',
    tagline: 'Classic cheesy goodness with a sweet banana bite.',
    description:
      'Our Cheesy Chezz Ball brings together banana sweetness, soft texture, and a savory cheese coating made for merienda cravings.',
    stocks: { Small: 48, Medium: 36, Large: 18 },
  },
  Choco: {
    baseName: 'Choco Chezz Ball',
    tagline: 'Chocolate-coated banana snack with a rich finish.',
    description:
      'The Choco Chezz Ball is smooth, chocolatey, and lightly sweet, perfect for dessert lovers who still want the comfort of banana snack balls.',
    stocks: { Small: 28, Medium: 30, Large: 16 },
  },
  'Sour Cream': {
    baseName: 'Sour Cream Ball',
    tagline: 'Tangy and creamy with a bold snack-time twist.',
    description:
      'Sour Cream Ball balances creamy seasoning and the natural banana base for a flavor profile that is savory, bright, and memorable.',
    stocks: { Small: 7, Medium: 15, Large: 10 },
  },
  'Chili BBQ': {
    baseName: 'Chili BBQ Chezz Ball',
    tagline: 'Smoky barbecue flavor with a spicy kick.',
    description:
      'Chili BBQ Chezz Ball delivers smoky barbecue sweetness and gentle heat on top of fluffy banana dough, ideal for adventurous snackers.',
    stocks: { Small: 13, Medium: 9, Large: 11 },
  },
};

const DEFAULT_ADMIN = {
  id: 'user-admin',
  firstName: 'Admin',
  lastName: 'ChezzBall',
  name: 'Admin ChezzBall',
  email: 'admin@chezzball.com',
  password: 'admin123',
  phone: '09170000000',
  role: 'admin',
};

const SAMPLE_CUSTOMERS = [
  {
    id: 'user-customer-1',
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    name: 'Juan Dela Cruz',
    email: 'juan@example.com',
    password: 'customer123',
    phone: '09171234567',
    role: 'customer',
  },
  {
    id: 'user-customer-2',
    firstName: 'Maria',
    lastName: 'Santos',
    name: 'Maria Santos',
    email: 'maria@example.com',
    password: 'customer123',
    phone: '09181234567',
    role: 'customer',
  },
];

const wait = (value, delay = 120) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(value), delay);
  });

const getStorage = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }

  return {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
  };
};

const createInitialProducts = () =>
  Object.entries(FLAVOR_DETAILS).flatMap(([flavor, details], flavorIndex) =>
    SIZE_OPTIONS.map((sizeOption, sizeIndex) => ({
      id: `prod-${flavorIndex + 1}-${sizeOption.size.toLowerCase()}`,
      sku: `${flavor.slice(0, 3).toUpperCase()}-${sizeOption.size.slice(0, 1)}`,
      name: details.baseName,
      flavor,
      size: sizeOption.size,
      pieces: sizeOption.pieces,
      price: sizeOption.price,
      basePrice: sizeOption.price,
      stock: details.stocks[sizeOption.size],
      description: details.description,
      tagline: details.tagline,
      imageUrl: FLAVOR_IMAGE_MAP[flavor],
      theme: FLAVOR_THEME_MAP[flavor],
      available: true,
      featured: sizeOption.size !== 'Small',
      popular: flavor === 'Cheese' && sizeOption.size === 'Medium',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }))
  );

const createInitialOrders = () => [
  {
    id: 'BCB-2026-00142',
    customerId: 'user-customer-1',
    customerName: 'Juan Dela Cruz',
    customerEmail: 'juan@example.com',
    shippingAddress: {
      firstName: 'Juan',
      lastName: 'Dela Cruz',
      phone: '09171234567',
      address: '123 Rizal Street',
      city: 'Bacolod City',
      province: 'Negros Occidental',
      zip: '6100',
      notes: 'Call when outside the gate.',
    },
    paymentMethod: 'Cash on Delivery',
    status: 'Pending',
    date: '2026-04-16T09:30:00.000Z',
    items: [
      {
        productId: 'prod-1-small',
        name: 'Cheesy Chezz Ball',
        flavor: 'Cheese',
        size: 'Small',
        pieces: 10,
        imageUrl: FLAVOR_IMAGE_MAP.Cheese,
        quantity: 2,
        price: 59,
      },
      {
        productId: 'prod-2-medium',
        name: 'Choco Chezz Ball',
        flavor: 'Choco',
        size: 'Medium',
        pieces: 15,
        imageUrl: FLAVOR_IMAGE_MAP.Choco,
        quantity: 1,
        price: 89,
      },
      {
        productId: 'prod-4-large',
        name: 'Chili BBQ Chezz Ball',
        flavor: 'Chili BBQ',
        size: 'Large',
        pieces: 35,
        imageUrl: FLAVOR_IMAGE_MAP['Chili BBQ'],
        quantity: 1,
        price: 199,
      },
    ],
    subtotal: 406,
    shippingFee: 50,
    total: 456,
  },
  {
    id: 'BCB-2026-00141',
    customerId: 'user-customer-2',
    customerName: 'Maria Santos',
    customerEmail: 'maria@example.com',
    shippingAddress: {
      firstName: 'Maria',
      lastName: 'Santos',
      phone: '09181234567',
      address: '45 San Juan Street',
      city: 'Talisay',
      province: 'Negros Occidental',
      zip: '6115',
      notes: '',
    },
    paymentMethod: 'Bank Transfer',
    status: 'Paid',
    date: '2026-04-15T11:10:00.000Z',
    items: [
      {
        productId: 'prod-3-medium',
        name: 'Sour Cream Ball',
        flavor: 'Sour Cream',
        size: 'Medium',
        pieces: 15,
        imageUrl: FLAVOR_IMAGE_MAP['Sour Cream'],
        quantity: 2,
        price: 89,
      },
    ],
    subtotal: 178,
    shippingFee: 50,
    total: 228,
  },
  {
    id: 'BCB-2026-00140',
    customerId: 'user-customer-1',
    customerName: 'Juan Dela Cruz',
    customerEmail: 'juan@example.com',
    shippingAddress: {
      firstName: 'Juan',
      lastName: 'Dela Cruz',
      phone: '09171234567',
      address: '123 Rizal Street',
      city: 'Bacolod City',
      province: 'Negros Occidental',
      zip: '6100',
      notes: '',
    },
    paymentMethod: 'Cash on Delivery',
    status: 'Shipped',
    date: '2026-04-14T15:45:00.000Z',
    items: [
      {
        productId: 'prod-1-large',
        name: 'Cheesy Chezz Ball',
        flavor: 'Cheese',
        size: 'Large',
        pieces: 35,
        imageUrl: FLAVOR_IMAGE_MAP.Cheese,
        quantity: 1,
        price: 199,
      },
    ],
    subtotal: 199,
    shippingFee: 50,
    total: 249,
  },
];

const seedDatabase = () => {
  const storage = getStorage();

  if (!storage.getItem(DB_KEYS.products)) {
    storage.setItem(DB_KEYS.products, JSON.stringify(createInitialProducts()));
  }

  if (!storage.getItem(DB_KEYS.users)) {
    storage.setItem(
      DB_KEYS.users,
      JSON.stringify([DEFAULT_ADMIN, ...SAMPLE_CUSTOMERS])
    );
  }

  if (!storage.getItem(DB_KEYS.orders)) {
    storage.setItem(DB_KEYS.orders, JSON.stringify(createInitialOrders()));
  }
};

const readTable = (key, fallbackFactory) => {
  seedDatabase();
  const storage = getStorage();
  const raw = storage.getItem(key);

  if (!raw) {
    const fallback = fallbackFactory();
    storage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    const fallback = fallbackFactory();
    storage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
};

const writeTable = (key, value) => {
  const storage = getStorage();
  storage.setItem(key, JSON.stringify(value));
  return value;
};

const getProducts = () => readTable(DB_KEYS.products, createInitialProducts);
const getUsers = () => readTable(DB_KEYS.users, () => [DEFAULT_ADMIN, ...SAMPLE_CUSTOMERS]);
const getOrders = () => readTable(DB_KEYS.orders, createInitialOrders);

const formatOrderForList = (order) => ({
  ...order,
  itemCount: order.items.reduce((sum, item) => sum + item.quantity, 0),
});

const generateOrderId = () =>
  `BCB-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`;

const ensureEmailIsUnique = (email, currentUserId) => {
  const users = getUsers();
  const exists = users.some(
    (user) =>
      user.email.toLowerCase() === email.toLowerCase() && user.id !== currentUserId
  );

  if (exists) {
    throw new Error('Email address is already in use.');
  }
};

export const getAdminCredentials = () => ({
  email: DEFAULT_ADMIN.email,
  password: DEFAULT_ADMIN.password,
});

export const fetchProducts = async () =>
  wait(
    getProducts().sort((a, b) => {
      if (a.flavor === b.flavor) {
        return SIZE_OPTIONS.findIndex((item) => item.size === a.size) -
          SIZE_OPTIONS.findIndex((item) => item.size === b.size);
      }

      return a.flavor.localeCompare(b.flavor);
    })
  );

export const fetchCategories = async () =>
  wait(['All', 'Cheese', 'Choco', 'Sour Cream', 'Chili BBQ']);

export const login = async (email, password) => {
  const users = getUsers();
  const user = users.find(
    (entry) =>
      entry.email.toLowerCase() === email.toLowerCase() &&
      entry.password === password
  );

  if (!user) {
    throw new Error('Invalid email or password.');
  }

  const { password: hiddenPassword, ...safeUser } = user;
  return wait(safeUser);
};

export const register = async (user) => {
  ensureEmailIsUnique(user.email);

  const users = getUsers();
  const newUser = {
    id: `user-${Date.now()}`,
    firstName: user.firstName,
    lastName: user.lastName,
    name: `${user.firstName} ${user.lastName}`.trim(),
    email: user.email,
    password: user.password,
    phone: user.phone,
    role: 'customer',
  };

  writeTable(DB_KEYS.users, [...users, newUser]);

  const { password: hiddenPassword, ...safeUser } = newUser;
  return wait(safeUser);
};

export const placeOrder = async (orderInput) => {
  const products = getProducts();

  const updatedProducts = [...products];

  orderInput.items.forEach((item) => {
    const productIndex = updatedProducts.findIndex(
      (product) => product.id === item.productId
    );

    if (productIndex === -1) {
      throw new Error(`Product ${item.name} is no longer available.`);
    }

    const product = updatedProducts[productIndex];

    if (product.stock < item.quantity) {
      throw new Error(`Not enough stock for ${product.name} (${product.size}).`);
    }

    updatedProducts[productIndex] = {
      ...product,
      stock: product.stock - item.quantity,
      updatedAt: new Date().toISOString(),
    };
  });

  writeTable(DB_KEYS.products, updatedProducts);

  const orders = getOrders();
  const newOrder = {
    ...orderInput,
    id: generateOrderId(),
    status: 'Pending',
    date: new Date().toISOString(),
  };

  writeTable(DB_KEYS.orders, [newOrder, ...orders]);
  return wait(newOrder);
};

export const fetchOrders = async () =>
  wait(getOrders().sort((a, b) => new Date(b.date) - new Date(a.date)).map(formatOrderForList));

export const fetchRecentOrders = async () =>
  wait(
    getOrders()
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
      .map(formatOrderForList)
  );

export const updateOrderStatus = async (orderId, status) => {
  const orders = getOrders();
  const updatedOrders = orders.map((order) =>
    order.id === orderId ? { ...order, status } : order
  );

  writeTable(DB_KEYS.orders, updatedOrders);
  return wait(updatedOrders.find((order) => order.id === orderId));
};

export const fetchStats = async () => {
  const products = getProducts();
  const orders = getOrders();
  const users = getUsers();

  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
  const flavorTotals = products.reduce((accumulator, product) => {
    const totalSold = orders.reduce((itemSum, order) => {
      const matchingItems = order.items.filter(
        (item) => item.productId === product.id
      );
      return (
        itemSum +
        matchingItems.reduce(
          (productSum, matchingItem) =>
            productSum + matchingItem.quantity * matchingItem.price,
          0
        )
      );
    }, 0);

    accumulator[product.flavor] = (accumulator[product.flavor] || 0) + totalSold;
    return accumulator;
  }, {});

  return wait({
    totalSales,
    totalOrders: orders.length,
    totalCustomers: users.filter((user) => user.role === 'customer').length,
    activeProducts: products.filter((product) => product.available).length,
    lowStockItems: products.filter((product) => product.stock <= 10).length,
    lowStockProducts: products.filter((product) => product.stock <= 10),
    flavorTotals,
  });
};

export const saveProduct = async (productInput) => {
  const products = getProducts();

  const normalizedProduct = {
    ...productInput,
    name: productInput.name.trim(),
    flavor: productInput.flavor,
    size: productInput.size,
    pieces: Number(productInput.pieces),
    price: Number(productInput.price),
    basePrice: Number(productInput.price),
    stock: Number(productInput.stock),
    available: Boolean(productInput.available),
    imageUrl: FLAVOR_IMAGE_MAP[productInput.flavor] || productInput.imageUrl,
    theme: FLAVOR_THEME_MAP[productInput.flavor] || 'cheese',
    updatedAt: new Date().toISOString(),
  };

  if (normalizedProduct.id) {
    const updatedProducts = products.map((product) =>
      product.id === normalizedProduct.id ? { ...product, ...normalizedProduct } : product
    );
    writeTable(DB_KEYS.products, updatedProducts);
    return wait(updatedProducts.find((product) => product.id === normalizedProduct.id));
  }

  const newProduct = {
    ...normalizedProduct,
    id: `prod-${Date.now()}`,
    sku: `${normalizedProduct.flavor.slice(0, 3).toUpperCase()}-${normalizedProduct.size.slice(0, 1)}`,
    createdAt: new Date().toISOString(),
    featured: false,
    popular: false,
  };

  writeTable(DB_KEYS.products, [newProduct, ...products]);
  return wait(newProduct);
};

export const deleteProduct = async (productId) => {
  const products = getProducts();
  writeTable(
    DB_KEYS.products,
    products.filter((product) => product.id !== productId)
  );

  return wait({ success: true });
};

export const toggleProductAvailability = async (productId) => {
  const products = getProducts();
  const updatedProducts = products.map((product) =>
    product.id === productId
      ? {
          ...product,
          available: !product.available,
          updatedAt: new Date().toISOString(),
        }
      : product
  );

  writeTable(DB_KEYS.products, updatedProducts);
  return wait(updatedProducts.find((product) => product.id === productId));
};

export const fetchCustomers = async () =>
  wait(
    getUsers()
      .filter((user) => user.role === 'customer')
      .map(({ password, ...safeUser }) => safeUser)
  );
