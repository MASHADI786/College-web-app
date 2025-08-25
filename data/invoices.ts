// data/invoices.ts

export type InvoiceStatus = 'Pending Review' | 'Approved' | 'Paid' | 'Rejected' | 'Overdue';

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string; // In this context, the freelancer's name
  issueDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  items: LineItem[];
  status: InvoiceStatus;
}

export const invoicesData: Invoice[] = [
  {
    id: 'inv1',
    invoiceNumber: 'INV-FL-001',
    clientName: 'Alice Johnson',
    issueDate: '2024-08-20',
    dueDate: '2024-09-19',
    items: [{ id: 'i1', description: 'E-commerce Platform - Final Milestone', quantity: 1, rate: 25000 }],
    status: 'Pending Review',
  },
  {
    id: 'inv2',
    invoiceNumber: 'INV-FL-002',
    clientName: 'Bob Smith',
    issueDate: '2024-08-15',
    dueDate: '2024-09-14',
    items: [{ id: 'i2', description: 'Marketing Campaign - August Retainer', quantity: 1, rate: 20000 }],
    status: 'Approved',
  },
  {
    id: 'inv3',
    invoiceNumber: 'INV-FL-003',
    clientName: 'Charlie Brown',
    issueDate: '2024-07-25',
    dueDate: '2024-08-24',
    items: [{ id: 'i3', description: 'Brand Identity - Final Payment', quantity: 1, rate: 30000 }],
    status: 'Paid',
  },
  {
    id: 'inv4',
    invoiceNumber: 'INV-FL-004',
    clientName: 'Alice Johnson',
    issueDate: '2024-07-01',
    dueDate: '2024-07-31',
    items: [{ id: 'i4', description: 'Initial Consultation Fee', quantity: 1, rate: 5000 }],
    status: 'Overdue',
  },
  {
    id: 'inv5',
    invoiceNumber: 'INV-FL-005',
    clientName: 'Diana Prince',
    issueDate: '2024-08-18',
    dueDate: '2024-09-17',
    items: [
        { id: 'i5a', description: 'SEO Audit', quantity: 1, rate: 15000 },
        { id: 'i5b', description: 'Keyword Research Report', quantity: 1, rate: 10000 },
    ],
    status: 'Rejected',
  },
];
