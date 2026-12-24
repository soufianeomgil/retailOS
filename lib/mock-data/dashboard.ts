
export const dashboardStats = [
  {
    title: "Total Revenue",
    value: "45,850 MAD",
    change: "+12.5%",
    description: "Compared to last month",
    trend: "up",
  },
  {
    title: "Total Sales",
    value: "128",
    change: "+8.2%",
    description: "Compared to last month",
    trend: "up",
  },
  {
    title: "Net Profit",
    value: "18,340 MAD",
    change: "+6.4%",
    description: "Compared to last month",
    trend: "up",
  },
  {
    title: "Total Customers",
    value: "89",
    change: "+14.2%",
    description: "Compared to last month",
    trend: "up",
  },
] as const;

export const revenueData = [
  { day: "Mon", revenue: 3200 },
  { day: "Tue", revenue: 4800 },
  { day: "Wed", revenue: 3900 },
  { day: "Thu", revenue: 6200 },
  { day: "Fri", revenue: 5100 },
  { day: "Sat", revenue: 8500 },
  { day: "Sun", revenue: 7100 },
];

export const recentSales = [
  {
    id: "SAL-1024",
    customer: "Sara Amrani",
    date: "Today, 14:32",
    amount: "850 MAD",
    status: "Completed",
  },
  {
    id: "SAL-1023",
    customer: "Walk-in Customer",
    date: "Today, 13:15",
    amount: "420 MAD",
    status: "Completed",
  },
  {
    id: "SAL-1022",
    customer: "Nadia Karim",
    date: "Today, 11:48",
    amount: "1,250 MAD",
    status: "Completed",
  },
  {
    id: "SAL-1021",
    customer: "Imane Alaoui",
    date: "Yesterday, 17:20",
    amount: "650 MAD",
    status: "Completed",
  },
];

export const lowStockProducts = [
  {
    name: "Classic Leather Handbag",
    sku: "BAG-001-BLK",
    stock: 2,
    threshold: 5,
  },
  {
    name: "Mini Shoulder Bag",
    sku: "BAG-014-BRN",
    stock: 3,
    threshold: 5,
  },
  {
    name: "Gold Pendant Necklace",
    sku: "JWL-008-GLD",
    stock: 1,
    threshold: 5,
  },
  {
    name: "Everyday Wallet",
    sku: "WAL-003-BLK",
    stock: 4,
    threshold: 5,
  },
];

export const topProducts = [
  { name: "Classic Shoulder Bag", units: 42, revenue: "12,600 MAD" },
  { name: "Mini Crossbody Bag", units: 31, revenue: "9,300 MAD" },
  { name: "Elegant Wallet", units: 24, revenue: "4,800 MAD" },
];
