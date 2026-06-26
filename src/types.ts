export type ActiveTab = 'dashboard' | 'analytics' | 'users' | 'inventory' | 'reports' | 'settings';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer' | 'Support';
  status: 'Active' | 'Suspended' | 'Offline';
  avatar?: string;
  joinedDate: string;
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface RecentActivity {
  id: string;
  type: 'system' | 'user' | 'security' | 'deploy' | 'marketing';
  title: string;
  description: string;
  time: string;
  timestamp: string;
}

export interface GeneratedReport {
  id: string;
  name: string;
  type: 'Performance' | 'Financial' | 'Security' | 'Inventory';
  format: 'PDF' | 'CSV' | 'XLSX';
  date: string;
  size: string;
  status: 'Completed' | 'Processing' | 'Failed';
}
