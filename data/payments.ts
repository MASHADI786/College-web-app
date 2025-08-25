// data/payments.ts
export interface PaymentMethod {
  id: string;
  type: 'Credit Card' | 'Bank Account';
  details: string; // e.g., 'Visa **** 1234' or 'HDFC Bank **** 5678'
  isDefault: boolean;
  accountHolder: string;
}

export let savedPaymentMethods: PaymentMethod[] = [
  { id: 'pm1', type: 'Bank Account', details: 'HDFC Bank **** 5678', isDefault: true, accountHolder: 'Partner Inc.' },
  { id: 'pm2', type: 'Credit Card', details: 'Visa **** 1234', isDefault: false, accountHolder: 'Partner Inc.' },
];