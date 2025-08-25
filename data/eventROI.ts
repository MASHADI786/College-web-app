export interface EventROI {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  totalCost: number;
  totalRevenue: number;
}

export interface ExpenseBreakdownItem {
  category: string;
  amount: number;
  color: string;
}

export const eventRoiData: EventROI[] = [
  { id: 'evt1', name: 'Annual Tech Fest 2024', date: '2024-10-25', totalCost: 150000, totalRevenue: 220000 },
  { id: 'evt2', name: 'Web Development Workshop', date: '2024-09-10', totalCost: 35000, totalRevenue: 55000 },
  { id: 'evt3', name: 'Alumni Meet & Greet', date: '2024-08-15', totalCost: 80000, totalRevenue: 65000 },
  { id: 'evt4', name: 'Guest Lecture on AI', date: '2024-07-20', totalCost: 20000, totalRevenue: 15000 },
];

export const overallRoiStats = {
  totalSpending: eventRoiData.reduce((sum, e) => sum + e.totalCost, 0),
  totalRevenue: eventRoiData.reduce((sum, e) => sum + e.totalRevenue, 0),
  get netProfit() {
    return this.totalRevenue - this.totalSpending;
  },
  get overallROI() {
    return this.totalSpending > 0 ? ((this.netProfit / this.totalSpending) * 100).toFixed(1) : '0.0';
  },
};

export const expenseBreakdown: ExpenseBreakdownItem[] = [
  { category: 'Venue & Logistics', amount: 95000, color: 'bg-blue-500' },
  { category: 'Marketing & Promotion', amount: 60000, color: 'bg-indigo-500' },
  { category: 'Catering', amount: 55000, color: 'bg-purple-500' },
  { category: 'Speakers & Guests', amount: 45000, color: 'bg-pink-500' },
  { category: 'Miscellaneous', amount: 30000, color: 'bg-slate-400' },
];
