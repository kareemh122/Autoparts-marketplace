import { 
  mockCategories, 
  mockProducts, 
  mockUsers, 
  mockAddresses, 
  mockOrders, 
  mockNotifications,
  mockReviews,
  mockPromoCodes,
  mockArticles,
  mockAnalytics
} from './mockData';

import {
  moreProducts,
  mockCustomers,
  mockPaymentMethods,
  mockVehicles,
  mockTickets,
  mockAuditLogs,
  mockFAQs,
  mockLoyaltyHistory,
  mockUserSettings,
  moreAddresses
} from './mockDataExtended';

// Combine products from both files
const allProducts = [...mockProducts, ...moreProducts];
const allAddresses = [...mockAddresses, ...moreAddresses];


// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Local storage helpers
const getFromStorage = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('Failed to save to localStorage:', e);
  }
};

// Initialize local storage with mock data
const initializeStorage = () => {
  if (!localStorage.getItem('autoparts_cart')) {
    saveToStorage('autoparts_cart', []);
  }
  if (!localStorage.getItem('autoparts_wishlist')) {
    saveToStorage('autoparts_wishlist', []);
  }
  if (!localStorage.getItem('autoparts_user')) {
    saveToStorage('autoparts_user', null);
  }
};

if (typeof window !== 'undefined') {
  initializeStorage();
}

// Create entity handler factory - matches base44 SDK API
const createEntityHandler = (entityName, getMockData) => ({
  // list(sortField, limit) or list(options)
  async list(sortFieldOrOptions, limit) {
    await delay(150);
    let data = [...getMockData()];
    
    // Handle different call patterns
    if (typeof sortFieldOrOptions === 'string') {
      // list(sortField, limit)
      const sortField = sortFieldOrOptions;
      if (sortField) {
        const isDesc = sortField.startsWith('-');
        const field = isDesc ? sortField.slice(1) : sortField;
        data.sort((a, b) => {
          if (a[field] < b[field]) return isDesc ? 1 : -1;
          if (a[field] > b[field]) return isDesc ? -1 : 1;
          return 0;
        });
      }
      if (limit) {
        data = data.slice(0, limit);
      }
    } else if (typeof sortFieldOrOptions === 'object') {
      // list(options)
      const options = sortFieldOrOptions || {};
      if (options.sort) {
        const isDesc = options.sort.startsWith('-');
        const field = isDesc ? options.sort.slice(1) : options.sort;
        data.sort((a, b) => {
          if (a[field] < b[field]) return isDesc ? 1 : -1;
          if (a[field] > b[field]) return isDesc ? -1 : 1;
          return 0;
        });
      }
      if (options.limit) {
        data = data.slice(0, options.limit);
      }
    }
    
    return data;
  },
  
  // filter(conditions, sortField, limit)
  async filter(conditions, sortField, limit) {
    await delay(150);
    let data = [...getMockData()];
    
    // Apply filter conditions
    if (conditions) {
      Object.entries(conditions).forEach(([key, value]) => {
        data = data.filter(item => item[key] === value);
      });
    }
    
    // Apply sorting
    if (sortField) {
      const isDesc = sortField.startsWith('-');
      const field = isDesc ? sortField.slice(1) : sortField;
      data.sort((a, b) => {
        if (a[field] < b[field]) return isDesc ? 1 : -1;
        if (a[field] > b[field]) return isDesc ? -1 : 1;
        return 0;
      });
    }
    
    // Apply limit
    if (limit) {
      data = data.slice(0, limit);
    }
    
    return data;
  },
  
  async get(id) {
    await delay(100);
    const data = getMockData();
    const item = data.find(d => d.id === id || d.slug === id);
    if (!item) throw new Error(`${entityName} not found`);
    return item;
  },
  
  async create(itemData) {
    await delay(200);
    const data = getMockData();
    const newItem = { id: `${entityName.toLowerCase()}-${Date.now()}`, ...itemData, created_date: new Date().toISOString() };
    data.push(newItem);
    return newItem;
  },
  
  async update(id, itemData) {
    await delay(200);
    const data = getMockData();
    const index = data.findIndex(d => d.id === id);
    if (index === -1) throw new Error(`${entityName} not found`);
    data[index] = { ...data[index], ...itemData };
    return data[index];
  },
  
  async delete(id) {
    await delay(200);
    const data = getMockData();
    const index = data.findIndex(d => d.id === id);
    if (index === -1) throw new Error(`${entityName} not found`);
    data.splice(index, 1);
    return { success: true };
  }
});

// Auth mock with demo user support
const authMock = {
  async me() {
    await delay(100);
    const user = getFromStorage('autoparts_user', null);
    if (!user) throw { status: 401, message: 'Not authenticated' };
    return user;
  },
  
  async login(email, password) {
    await delay(500);
    // Check for demo credentials
    if (email === 'admin@autoparts.eg' && password === 'admin123') {
      const adminUser = { ...mockUsers.admin };
      saveToStorage('autoparts_user', adminUser);
      return adminUser;
    }
    if (email === 'demo@autoparts.eg' && password === 'demo123') {
      const customerUser = { ...mockUsers.customer };
      saveToStorage('autoparts_user', customerUser);
      return customerUser;
    }
    // Accept any other credentials for demo
    const user = { 
      ...mockUsers.customer, 
      id: `user-${Date.now()}`,
      email,
      name: email.split('@')[0],
      role: 'customer'
    };
    saveToStorage('autoparts_user', user);
    return user;
  },
  
  async register(userData) {
    await delay(500);
    const user = { 
      id: `user-${Date.now()}`,
      ...userData,
      role: 'customer',
      loyalty_points: 0,
      is_verified: false,
      created_at: new Date().toISOString()
    };
    saveToStorage('autoparts_user', user);
    return user;
  },
  
  logout(redirectUrl) {
    saveToStorage('autoparts_user', null);
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  },
  
  redirectToLogin(returnUrl) {
    window.location.href = '/Login' + (returnUrl ? `?returnUrl=${encodeURIComponent(returnUrl)}` : '');
  }
};

// Cart items stored in localStorage
const CartItem = {
  async list() {
    await delay(100);
    return getFromStorage('autoparts_cart', []);
  },
  
  async filter(conditions) {
    await delay(100);
    const items = getFromStorage('autoparts_cart', []);
    if (conditions && conditions.user_id) {
      return items;
    }
    return items;
  },
  
  async create(itemData) {
    await delay(150);
    const items = getFromStorage('autoparts_cart', []);
    const product = mockProducts.find(p => p.id === itemData.product_id);
    
    const existingIndex = items.findIndex(i => i.product_id === itemData.product_id);
    if (existingIndex >= 0) {
      items[existingIndex].quantity += (itemData.quantity || 1);
    } else {
      items.push({
        id: `cart-${Date.now()}`,
        ...itemData,
        product,
        created_date: new Date().toISOString()
      });
    }
    
    saveToStorage('autoparts_cart', items);
    return items;
  },
  
  async update(id, itemData) {
    await delay(150);
    const items = getFromStorage('autoparts_cart', []);
    const index = items.findIndex(i => i.id === id);
    if (index >= 0) {
      items[index] = { ...items[index], ...itemData };
      saveToStorage('autoparts_cart', items);
    }
    return items[index];
  },
  
  async delete(id) {
    await delay(150);
    let items = getFromStorage('autoparts_cart', []);
    items = items.filter(i => i.id !== id);
    saveToStorage('autoparts_cart', items);
    return { success: true };
  }
};

// Wishlist stored in localStorage
const Wishlist = {
  async list() {
    await delay(100);
    return getFromStorage('autoparts_wishlist', []);
  },
  
  async filter(conditions) {
    await delay(100);
    return getFromStorage('autoparts_wishlist', []);
  },
  
  async create(itemData) {
    await delay(150);
    const items = getFromStorage('autoparts_wishlist', []);
    const product = mockProducts.find(p => p.id === itemData.product_id);
    
    if (!items.find(i => i.product_id === itemData.product_id)) {
      items.push({
        id: `wishlist-${Date.now()}`,
        ...itemData,
        product,
        created_date: new Date().toISOString()
      });
      saveToStorage('autoparts_wishlist', items);
    }
    
    return items;
  },
  
  async delete(id) {
    await delay(150);
    let items = getFromStorage('autoparts_wishlist', []);
    items = items.filter(i => i.id !== id && i.product_id !== id);
    saveToStorage('autoparts_wishlist', items);
    return { success: true };
  }
};

// Main client export
export const base44 = {
  auth: authMock,
  
  entities: {
    Category: createEntityHandler('Category', () => mockCategories),
    Product: createEntityHandler('Product', () => allProducts),
    Address: createEntityHandler('Address', () => allAddresses),
    Order: createEntityHandler('Order', () => mockOrders),
    Notification: createEntityHandler('Notification', () => mockNotifications),
    Review: createEntityHandler('Review', () => mockReviews),
    PromoCode: createEntityHandler('PromoCode', () => mockPromoCodes),
    Article: createEntityHandler('Article', () => mockArticles),
    // New entities for enterprise features
    Ticket: createEntityHandler('Ticket', () => mockTickets),
    Customer: createEntityHandler('Customer', () => mockCustomers),
    Vehicle: createEntityHandler('Vehicle', () => mockVehicles),
    PaymentMethod: createEntityHandler('PaymentMethod', () => mockPaymentMethods),
    AuditLog: createEntityHandler('AuditLog', () => mockAuditLogs),
    FAQ: createEntityHandler('FAQ', () => mockFAQs),
    LoyaltyHistory: createEntityHandler('LoyaltyHistory', () => mockLoyaltyHistory),
    CartItem,
    Wishlist,
  },
  
  // Get user settings
  settings: {
    async get(userId) {
      await delay(100);
      return mockUserSettings[userId] || mockUserSettings['user-1'];
    },
    async update(userId, settings) {
      await delay(200);
      mockUserSettings[userId] = { ...mockUserSettings[userId], ...settings };
      return mockUserSettings[userId];
    }
  },
  
  // Analytics data for admin
  analytics: {
    async getDashboard() {
      await delay(200);
      return mockAnalytics;
    }
  },
  
  // Logging (no-op in standalone mode)
  appLogs: {
    logUserInApp: async () => {},
    log: async () => {},
  }
};

// Named entity exports for convenience
export const Category = base44.entities.Category;
export const Product = base44.entities.Product;
export const Address = base44.entities.Address;
export const Order = base44.entities.Order;
export const Notification = base44.entities.Notification;
export const Review = base44.entities.Review;
export const PromoCode = base44.entities.PromoCode;
export const Article = base44.entities.Article;
export const Ticket = base44.entities.Ticket;
export const Customer = base44.entities.Customer;
export const Vehicle = base44.entities.Vehicle;
export const PaymentMethod = base44.entities.PaymentMethod;
export const AuditLog = base44.entities.AuditLog;
export const FAQ = base44.entities.FAQ;
export const LoyaltyHistory = base44.entities.LoyaltyHistory;
