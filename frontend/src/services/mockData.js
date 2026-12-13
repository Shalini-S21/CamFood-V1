// CampusFlow Mock Database - Exactly mirrors Oracle DB Seed Data
export const mockColleges = [
  { id: 1, code: 'KCE', name: 'Karpagam College of Engineering', emailDomain: 'kce.ac.in' },
  { id: 2, code: 'KIT', name: 'Karpagam Institute of Technology', emailDomain: 'kit.ac.in' },
  { id: 3, code: 'KAHE', name: 'Karpagam Academy of Higher Education', emailDomain: 'kahe.edu.in' }
];

export const mockCanteens = [
  {
    id: 1,
    collegeId: 1,
    collegeName: 'Karpagam College of Engineering',
    collegeCode: 'KCE',
    name: 'KCE Canteen 1',
    locationDesc: 'Main Block Ground Floor, North Wing',
    vendorUserId: 2,
    vendorName: 'KCE Main Canteen Vendor',
    activeTokenCount: 12,
    queueStatus: 'HIGH',
    estimatedWaitRange: '11–14 minutes',
    available: true
  },
  {
    id: 2,
    collegeId: 1,
    collegeName: 'Karpagam College of Engineering',
    collegeCode: 'KCE',
    name: 'KCE Canteen 2',
    locationDesc: 'Mechanical Block Food Court',
    vendorUserId: 3,
    vendorName: 'KCE Food Court Vendor',
    activeTokenCount: 7,
    queueStatus: 'MODERATE',
    estimatedWaitRange: '6–10 minutes',
    available: true
  },
  {
    id: 3,
    collegeId: 2,
    collegeName: 'Karpagam Institute of Technology',
    collegeCode: 'KIT',
    name: 'KIT Canteen 1',
    locationDesc: 'Central Campus Dining Plaza',
    vendorUserId: 4,
    vendorName: 'KIT Central Canteen Vendor',
    activeTokenCount: 5,
    queueStatus: 'MODERATE',
    estimatedWaitRange: '5–8 minutes',
    available: true
  },
  {
    id: 4,
    collegeId: 3,
    collegeName: 'Karpagam Academy of Higher Education',
    collegeCode: 'KAHE',
    name: 'KAHE Canteen 1',
    locationDesc: 'Block B Student Center',
    vendorUserId: 5,
    vendorName: 'KAHE Main Dining Vendor',
    activeTokenCount: 9,
    queueStatus: 'HIGH',
    estimatedWaitRange: '10–13 minutes',
    available: true
  },
  {
    id: 5,
    collegeId: 3,
    collegeName: 'Karpagam Academy of Higher Education',
    collegeCode: 'KAHE',
    name: 'KAHE Canteen 2',
    locationDesc: 'South Gate Express Cafeteria',
    vendorUserId: 6,
    vendorName: 'KAHE Cafeteria Vendor',
    activeTokenCount: 3,
    queueStatus: 'LOW',
    estimatedWaitRange: '2–5 minutes',
    available: true
  }
];

export const mockFoodItems = [
  // KCE Canteen 1 Foods & Snacks (canteenId: 1)
  { id: 1, canteenId: 1, canteenName: 'KCE Canteen 1', name: 'Chicken Rice', category: 'FOOD', price: 90.00, isAvailable: 1, description: 'Fragrant seasoned basmati rice served with spiced chicken & gravy', imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60' },
  { id: 2, canteenId: 1, canteenName: 'KCE Canteen 1', name: 'Veg Fried Rice', category: 'FOOD', price: 75.00, isAvailable: 1, description: 'Wok-tossed aromatic rice with fresh vegetables & soy glaze', imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&auto=format&fit=crop&q=60' },
  { id: 3, canteenId: 1, canteenName: 'KCE Canteen 1', name: 'Chicken Noodles', category: 'FOOD', price: 85.00, isAvailable: 1, description: 'Stir-fried noodles with shredded chicken and oriental sauces', imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=60' },
  { id: 4, canteenId: 1, canteenName: 'KCE Canteen 1', name: 'South Indian Veg Meals', category: 'FOOD', price: 60.00, isAvailable: 1, description: 'Traditional south Indian thali with sambar, rasam, kootu & appalam', imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=500&auto=format&fit=crop&q=60' },
  { id: 5, canteenId: 1, canteenName: 'KCE Canteen 1', name: 'Egg Biryani', category: 'FOOD', price: 70.00, isAvailable: 1, description: 'Flavorful dum biryani served with two eggs and raita', imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&auto=format&fit=crop&q=60' },
  { id: 6, canteenId: 1, canteenName: 'KCE Canteen 1', name: 'Crispy Samosa (2 pcs)', category: 'SNACK', price: 25.00, isAvailable: 1, description: 'Golden pastry pockets stuffed with spiced potato & mint chutney', imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&auto=format&fit=crop&q=60' },
  { id: 7, canteenId: 1, canteenName: 'KCE Canteen 1', name: 'Egg Puffs', category: 'SNACK', price: 20.00, isAvailable: 1, description: 'Flaky puff pastry baked with spiced boiled egg masala', imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=60' },
  { id: 8, canteenId: 1, canteenName: 'KCE Canteen 1', name: 'Veg Cheese Grilled Sandwich', category: 'SNACK', price: 45.00, isAvailable: 1, description: 'Toasted artisan bread with cheese, cucumber, tomato & mint', imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60' },
  { id: 9, canteenId: 1, canteenName: 'KCE Canteen 1', name: 'Crispy Pani Puri', category: 'SNACK', price: 35.00, isAvailable: 1, description: 'Crispy semolina spheres with spicy mint water & sweet tamarind', imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500&auto=format&fit=crop&q=60' },

  // KCE Canteen 2 Foods & Snacks (canteenId: 2)
  { id: 10, canteenId: 2, canteenName: 'KCE Canteen 2', name: 'Seeraga Samba Chicken Biryani', category: 'FOOD', price: 110.00, isAvailable: 1, description: 'Authentic Dindigul style chicken biryani served with brinjal curry', imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60' },
  { id: 11, canteenId: 2, canteenName: 'KCE Canteen 2', name: 'Paneer Butter Masala + 3 Roti', category: 'FOOD', price: 85.00, isAvailable: 1, description: 'Soft wheat rotis with rich cottage cheese gravy', imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=60' },
  { id: 12, canteenId: 2, canteenName: 'KCE Canteen 2', name: 'Crispy Chicken Cutlet (2 pcs)', category: 'SNACK', price: 40.00, isAvailable: 1, description: 'Golden breaded minced chicken patties with hot sauce', imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&auto=format&fit=crop&q=60' },

  // KIT Main Canteen Foods & Snacks (canteenId: 3)
  { id: 14, canteenId: 3, canteenName: 'KIT Main Canteen', name: 'Ghee Roast Dosa', category: 'FOOD', price: 50.00, isAvailable: 1, description: 'Crispy golden rice crepe roasted in pure ghee with sambar & chutneys', imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=500&auto=format&fit=crop&q=60' },
  { id: 15, canteenId: 3, canteenName: 'KIT Main Canteen', name: 'Chicken Kothu Parotta', category: 'FOOD', price: 80.00, isAvailable: 1, description: 'Shredded flaky parotta wok-tossed with egg, chicken & salna', imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&auto=format&fit=crop&q=60' },
  { id: 16, canteenId: 3, canteenName: 'KIT Main Canteen', name: 'Mushroom Roll', category: 'SNACK', price: 35.00, isAvailable: 1, description: 'Warm kathi roll stuffed with sauteed garlic mushrooms', imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60' },

  // KAHE Food Court 1 Foods & Snacks (canteenId: 4)
  { id: 17, canteenId: 4, canteenName: 'KAHE Food Court 1', name: 'Hyderabadi Chicken Biryani', category: 'FOOD', price: 120.00, isAvailable: 1, description: 'Long grain aromatic rice cooked with marinated chicken & herbs', imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60' },
  { id: 18, canteenId: 4, canteenName: 'KAHE Food Court 1', name: 'Veg Manchurian Noodles', category: 'FOOD', price: 70.00, isAvailable: 1, description: 'Hakka noodles served with crispy vegetable balls in tangy gravy', imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=60' },

  // KAHE Food Court 2 Foods & Snacks (canteenId: 5)
  { id: 19, canteenId: 5, canteenName: 'KAHE Food Court 2', name: 'Mini Tiffin Combo', category: 'FOOD', price: 65.00, isAvailable: 1, description: '1 Idli, 1 Vada, Small Masala Dosa & Kesari combo', imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=500&auto=format&fit=crop&q=60' },
  { id: 20, canteenId: 5, canteenName: 'KAHE Food Court 2', name: 'Sweet Corn Cheese Roll', category: 'SNACK', price: 30.00, isAvailable: 1, description: 'Crunchy golden roll packed with melted cheese and sweet corn', imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&auto=format&fit=crop&q=60' }
];

export const mockActiveTokens = [
  {
    id: 101,
    tokenNumber: 126,
    canteenId: 1,
    canteenName: 'KCE Canteen 1',
    studentId: 7,
    studentName: 'Aravind Kumar (KCE)',
    studentEmail: 'aravind@kce.ac.in',
    foodItemId: 6,
    foodName: 'Crispy Samosa (2 pcs)',
    foodCategory: 'SNACK',
    quantity: 2,
    totalAmount: 50.00,
    status: 'NEXT',
    calledAt: new Date(Date.now() - 35000).toISOString(), // 35 seconds ago
    createdAt: new Date(Date.now() - 720000).toISOString(),
    peopleAhead: 0,
    estimatedWait: 'Immediate (Next)',
    remainingArrivalSeconds: 85
  },
  {
    id: 102,
    tokenNumber: 127,
    canteenId: 1,
    canteenName: 'KCE Canteen 1',
    studentId: 6,
    studentName: 'Shalini S (KCE)',
    studentEmail: 'shalini@kce.ac.in',
    foodItemId: 1,
    foodName: 'Chicken Rice',
    foodCategory: 'FOOD',
    quantity: 1,
    totalAmount: 90.00,
    status: 'WAITING',
    createdAt: new Date(Date.now() - 480000).toISOString(),
    peopleAhead: 1,
    estimatedWait: '3–6 minutes',
    remainingArrivalSeconds: null
  },
  {
    id: 103,
    tokenNumber: 128,
    canteenId: 1,
    canteenName: 'KCE Canteen 1',
    studentId: 8,
    studentName: 'Rohit K (KCE)',
    studentEmail: 'rohit@kce.ac.in',
    foodItemId: 3,
    foodName: 'Chicken Noodles',
    foodCategory: 'FOOD',
    quantity: 1,
    totalAmount: 85.00,
    status: 'WAITING',
    createdAt: new Date(Date.now() - 300000).toISOString(),
    peopleAhead: 2,
    estimatedWait: '6–9 minutes',
    remainingArrivalSeconds: null
  },
  {
    id: 104,
    tokenNumber: 129,
    canteenId: 1,
    canteenName: 'KCE Canteen 1',
    studentId: 9,
    studentName: 'Sneha M (KCE)',
    studentEmail: 'sneha@kce.ac.in',
    foodItemId: 7,
    foodName: 'Egg Puffs',
    foodCategory: 'SNACK',
    quantity: 1,
    totalAmount: 20.00,
    status: 'WAITING',
    createdAt: new Date(Date.now() - 180000).toISOString(),
    peopleAhead: 3,
    estimatedWait: '9–12 minutes',
    remainingArrivalSeconds: null
  },
  {
    id: 105,
    tokenNumber: 130,
    canteenId: 1,
    canteenName: 'KCE Canteen 1',
    studentId: 10,
    studentName: 'Dinesh P (KCE)',
    studentEmail: 'dinesh@kce.ac.in',
    foodItemId: 8,
    foodName: 'Veg Grilled Sandwich',
    foodCategory: 'SNACK',
    quantity: 1,
    totalAmount: 45.00,
    status: 'WAITING',
    createdAt: new Date(Date.now() - 60000).toISOString(),
    peopleAhead: 4,
    estimatedWait: '11–14 minutes',
    remainingArrivalSeconds: null
  }
];

export const mockOrdersHistory = [
  {
    id: 99,
    tokenNumber: 125,
    canteenId: 1,
    canteenName: 'KCE Canteen 1',
    foodName: 'Fried Rice',
    quantity: 1,
    totalAmount: 75.00,
    status: 'DISTRIBUTED',
    createdAt: new Date(Date.now() - 1200000).toISOString(),
    distributedAt: new Date(Date.now() - 360000).toISOString()
  },
  {
    id: 98,
    tokenNumber: 124,
    canteenId: 1,
    canteenName: 'KCE Canteen 1',
    foodName: 'Chicken Rice',
    quantity: 1,
    totalAmount: 90.00,
    status: 'DISTRIBUTED',
    createdAt: new Date(Date.now() - 1500000).toISOString(),
    distributedAt: new Date(Date.now() - 600000).toISOString()
  },
  {
    id: 97,
    tokenNumber: 123,
    canteenId: 1,
    canteenName: 'KCE Canteen 1',
    foodName: 'Fried Rice',
    quantity: 1,
    totalAmount: 75.00,
    status: 'CANCELLED',
    createdAt: new Date(Date.now() - 2100000).toISOString(),
    cancelledAt: new Date(Date.now() - 1800000).toISOString()
  }
];

// Top 3 Hot Sales
export const mockHotSaleFoods = {
  category: 'FOOD',
  rankings: [
    { rank: 1, foodItemId: 1, foodName: 'Chicken Rice', orderCount: 87, popularityTrend: '+24% peak velocity' },
    { rank: 2, foodItemId: 2, foodName: 'Fried Rice', orderCount: 71, popularityTrend: '+18% peak velocity' },
    { rank: 3, foodItemId: 3, foodName: 'Noodles', orderCount: 64, popularityTrend: '+12% peak velocity' }
  ],
  aiAnalysisSummary: "AI Sales Insight: 'Chicken Rice' is dominating today's campus lunch rush with 87 orders. Maintain steady batch cooking."
};

export const mockHotSaleSnacks = {
  category: 'SNACK',
  rankings: [
    { rank: 1, foodItemId: 6, foodName: 'Samosa', orderCount: 93, popularityTrend: '+31% break velocity' },
    { rank: 2, foodItemId: 7, foodName: 'Puffs', orderCount: 76, popularityTrend: '+22% break velocity' },
    { rank: 3, foodItemId: 8, foodName: 'Sandwich', orderCount: 61, popularityTrend: '+15% break velocity' }
  ],
  aiAnalysisSummary: "AI Snack Insight: 'Samosa' leads break interval transactions with 93 orders. Fast-prep inventory recommended."
};

export const mockDemandPrediction = {
  canteenId: 1,
  canteenName: 'KCE Canteen 1',
  predictions: [
    { foodItemId: 1, foodName: 'Chicken Rice', category: 'FOOD', predictedDemandOrders: 65, demandLevel: 'High', recommendedPortions: 65, rationale: 'High student lunch preference pattern; consistent surge during 12:45 - 1:15 PM.' },
    { foodItemId: 2, foodName: 'Fried Rice', category: 'FOOD', predictedDemandOrders: 52, demandLevel: 'High', recommendedPortions: 52, rationale: 'Popular wok-prepared staple with consistent reorder volume.' },
    { foodItemId: 6, foodName: 'Crispy Samosa', category: 'SNACK', predictedDemandOrders: 80, demandLevel: 'Surge', recommendedPortions: 80, rationale: 'High velocity during 10:45 AM and 3:30 PM interval breaks.' },
    { foodItemId: 7, foodName: 'Egg Puffs', category: 'SNACK', predictedDemandOrders: 70, demandLevel: 'High', recommendedPortions: 70, rationale: 'Consistent mid-morning snack pick.' }
  ],
  vendorPreparationRecommendation: "Prepare approximately 65 quantity of Chicken Rice and 52 quantity of Fried Rice before 12:30 PM."
};

export const mockQueueIntelligence = {
  canteenId: 1,
  canteenName: 'KCE Canteen 1',
  peakPeriodWindow: '12:45 PM – 1:15 PM',
  currentQueueLevel: 'High',
  estimatedWaitRange: '11–14 minutes',
  averageMinutesPerToken: 2.5,
  hourlyDistribution: {
    '09:00': 14,
    '10:00': 28,
    '11:00': 35,
    '12:00': 72,
    '13:00': 89,
    '14:00': 42,
    '15:00': 31,
    '16:00': 64
  },
  smartRecommendation: 'Peak Period: 12:45 PM – 1:15 PM. Current queue: High. Estimated wait: 11–14 minutes. Batching active wok queues recommended.'
};
