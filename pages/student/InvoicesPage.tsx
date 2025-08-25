import React, { useState, useMemo } from 'react';
import { DocumentTextIcon } from '../../components/icons/DocumentTextIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';
import { PencilIcon } from '../../components/icons/PencilIcon';
import { DownloadIcon } from '../../components/icons/DownloadIcon';
import { PaperAirplaneIcon } from '../../components/icons/PaperAirplaneIcon';
import { CheckCircleIcon } from '../../components/icons/CheckCircleIcon';

// Declare external libraries to TypeScript
declare var jspdf: any;

// --- Type Definitions ---
type InvoiceStatus = 'Paid' | 'Due' | 'Overdue';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  clientEmail: string;
  issueDate: string;
  dueDate: string;
  items: LineItem[];
  status: InvoiceStatus;
}

// --- Initial Data ---
const initialInvoices: Invoice[] = [
  { id: '1', invoiceNumber: 'INV-001', clientName: 'ConnectApp', clientEmail: 'billing@connectapp.com', issueDate: '2024-08-01', dueDate: '2024-08-31', items: [{id: 'i1', description: 'Mobile App UI/UX Design', quantity: 1, rate: 30000}], status: 'Paid' },
  { id: '2', invoiceNumber: 'INV-002', clientName: 'StyleHub', clientEmail: 'accounts@stylehub.com', issueDate: '2024-08-10', dueDate: '2024-09-09', items: [{id: 'i2', description: 'E-commerce Website Dev - Milestone 1', quantity: 1, rate: 40000}], status: 'Due' },
  { id: '3', invoiceNumber: 'INV-003', clientName: 'Innovate Co.', clientEmail: 'payments@innovate.co', issueDate: '2024-07-05', dueDate: '2024-08-04', items: [{id: 'i3', description: 'Brand Identity & Logo Design', quantity: 1, rate: 45000}], status: 'Overdue' },
];

// --- Helper Components ---
const StatusBadge: React.FC<{ status: InvoiceStatus }> = ({ status }) => {
  const statusClasses: Record<InvoiceStatus, string> = {
    Paid: 'bg-green-100 text-green-800',
    Due: 'bg-yellow-100 text-yellow-800',
    Overdue: 'bg-red-100 text-red-800',
  };
  return <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block ${statusClasses[status]}`}>{status}</span>;
};

const InvoicesPage: React.FC = () => {
    const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
    const [activeFilter, setActiveFilter] = useState<'All' | InvoiceStatus>('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newInvoice, setNewInvoice] = useState<Omit<Invoice, 'id' | 'invoiceNumber'>>({
        clientName: '', clientEmail: '', issueDate: new Date().toISOString().split('T')[0], dueDate: '', items: [{ id: '1', description: '', quantity: 1, rate: 0 }], status: 'Due'
    });

    const { totalInvoiced, totalPaid, totalOutstanding } = useMemo(() => {
        const invoiced = invoices.reduce((sum, inv) => sum + inv.items.reduce((itemSum, item) => itemSum + item.quantity * item.rate, 0), 0);
        const paid = invoices.filter(i => i.status === 'Paid').reduce((sum, inv) => sum + inv.items.reduce((itemSum, item) => itemSum + item.quantity * item.rate, 0), 0);
        return { totalInvoiced: invoiced, totalPaid: paid, totalOutstanding: invoiced - paid };
    }, [invoices]);

    const kpiData = [
        { title: "Total Invoiced", value: `₹${totalInvoiced.toLocaleString()}` },
        { title: "Total Paid", value: `₹${totalPaid.toLocaleString()}` },
        { title: "Total Outstanding", value: `₹${totalOutstanding.toLocaleString()}` },
    ];
    
    const filteredInvoices = activeFilter === 'All' ? invoices : invoices.filter(i => i.status === activeFilter);

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setNewInvoice({ clientName: '', clientEmail: '', issueDate: new Date().toISOString().split('T')[0], dueDate: '', items: [{ id: '1', description: '', quantity: 1, rate: 0 }], status: 'Due' });
    };

    const handleInvoiceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setNewInvoice({ ...newInvoice, [e.target.name]: e.target.value });
    };

    const handleItemChange = (itemId: string, field: keyof Omit<LineItem, 'id'>, value: string | number) => {
        const updatedItems = newInvoice.items.map(item =>
            item.id === itemId ? { ...item, [field]: value } : item
        );
        setNewInvoice({ ...newInvoice, items: updatedItems });
    };

    const handleAddItem = () => {
        setNewInvoice({ ...newInvoice, items: [...newInvoice.items, { id: Date.now().toString(), description: '', quantity: 1, rate: 0 }] });
    };

    const handleRemoveItem = (itemId: string) => {
        if (newInvoice.items.length > 1) {
            setNewInvoice({ ...newInvoice, items: newInvoice.items.filter(item => item.id !== itemId) });
        }
    };
    
    const handleCreateInvoice = (e: React.FormEvent) => {
        e.preventDefault();
        const createdInvoice: Invoice = {
            ...newInvoice,
            id: Date.now().toString(),
            invoiceNumber: `INV-00${invoices.length + 1}`,
        };
        setInvoices([createdInvoice, ...invoices]);
        handleCloseModal();
    };

    const handleDeleteInvoice = (id: string) => {
        if (window.confirm('Are you sure you want to delete this invoice?')) {
            setInvoices(invoices.filter(inv => inv.id !== id));
        }
    };
    
    const handleMarkAsPaid = (id: string) => {
        setInvoices(invoices.map(inv => inv.id === id ? {...inv, status: 'Paid'} : inv));
    };

    const handleSendReminder = (invoice: Invoice) => {
        alert(`A payment reminder has been sent to ${invoice.clientName} for invoice ${invoice.invoiceNumber}.`);
    };

    const handleDownloadPdf = (invoice: Invoice) => {
        const { jsPDF } = jspdf;
        const doc = new jsPDF();
        
        doc.setFontSize(22);
        doc.text(`Invoice #${invoice.invoiceNumber}`, 20, 20);

        doc.setFontSize(12);
        doc.text(`Client: ${invoice.clientName}`, 20, 30);
        doc.text(`Email: ${invoice.clientEmail}`, 20, 35);
        
        doc.text(`Issue Date: ${invoice.issueDate}`, 140, 30);
        doc.text(`Due Date: ${invoice.dueDate}`, 140, 35);
        
        let y = 50;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text("Description", 20, y);
        doc.text("Qty", 120, y);
        doc.text("Rate", 140, y);
        doc.text("Amount", 170, y);
        y += 2;
        doc.setLineWidth(0.5);
        doc.line(20, y, 190, y);
        y += 8;
        doc.setFont('helvetica', 'normal');
        
        let total = 0;
        invoice.items.forEach(item => {
            const amount = item.quantity * item.rate;
            total += amount;
            doc.text(item.description, 20, y);
            doc.text(item.quantity.toString(), 120, y);
            doc.text(`₹${item.rate.toLocaleString()}`, 140, y);
            doc.text(`₹${amount.toLocaleString()}`, 170, y);
            y += 7;
        });
        
        y += 5;
        doc.line(140, y, 190, y);
        y += 7;
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(`Total: ₹${total.toLocaleString()}`, 140, y);

        doc.save(`Invoice-${invoice.invoiceNumber}.pdf`);
    };


    const invoiceTotal = useMemo(() => {
        return newInvoice.items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
    }, [newInvoice.items]);

  return (
    <>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
                <DocumentTextIcon className="w-10 h-10 text-slate-500" />
                <div>
                <h1 className="text-3xl font-bold text-slate-800">Invoices</h1>
                <p className="text-slate-500 mt-1">Create, send, and manage invoices for your freelance clients.</p>
                </div>
            </div>
            <button onClick={handleOpenModal} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                <PlusIcon className="w-5 h-5 mr-2" />
                Create New Invoice
            </button>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {kpiData.map(kpi => (
                 <div key={kpi.title} className="bg-white p-6 rounded-lg border border-slate-200">
                    <p className="text-sm font-medium text-slate-500">{kpi.title}</p>
                    <p className="text-3xl font-bold text-slate-800 mt-2">{kpi.value}</p>
                </div>
            ))}
        </div>
        
        {/* Filters and Table */}
        <div className="bg-white rounded-lg border border-slate-200">
             <div className="p-4 border-b border-slate-200 flex space-x-1">
                {(['All', 'Paid', 'Due', 'Overdue'] as const).map(cat => (
                    <button key={cat} onClick={() => setActiveFilter(cat)} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${activeFilter === cat ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                        {cat}
                    </button>
                ))}
            </div>
            <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left text-slate-500">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                        <tr>
                            <th className="px-6 py-3">Invoice #</th>
                            <th className="px-6 py-3">Client</th>
                            <th className="px-6 py-3">Dates</th>
                            <th className="px-6 py-3">Amount</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredInvoices.map(inv => (
                            <tr key={inv.id} className="bg-white border-b hover:bg-slate-50">
                                <td className="px-6 py-4 font-bold text-slate-800">{inv.invoiceNumber}</td>
                                <td className="px-6 py-4 font-medium text-slate-900">{inv.clientName}</td>
                                <td className="px-6 py-4">Due: {inv.dueDate}</td>
                                <td className="px-6 py-4 font-semibold">₹{inv.items.reduce((s, i) => s + i.quantity * i.rate, 0).toLocaleString()}</td>
                                <td className="px-6 py-4"><StatusBadge status={inv.status} /></td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end space-x-1">
                                        {inv.status !== 'Paid' && <button onClick={() => handleMarkAsPaid(inv.id)} title="Mark as Paid" className="p-2 text-slate-500 rounded-md hover:bg-green-100 hover:text-green-600"><CheckCircleIcon className="w-5 h-5"/></button>}
                                        <button onClick={() => handleSendReminder(inv)} title="Send Reminder" className="p-2 text-slate-500 rounded-md hover:bg-blue-100 hover:text-blue-600"><PaperAirplaneIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleDownloadPdf(inv)} title="Download PDF" className="p-2 text-slate-500 rounded-md hover:bg-slate-200 hover:text-slate-800"><DownloadIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleDeleteInvoice(inv.id)} title="Delete" className="p-2 text-slate-500 rounded-md hover:bg-red-100 hover:text-red-600"><TrashIcon className="w-5 h-5"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                 </table>
            </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <form onSubmit={handleCreateInvoice} className="bg-white rounded-lg shadow-xl w-full max-w-3xl">
                <div className="p-6 border-b border-slate-200"><h2 className="text-xl font-semibold text-slate-800">Create New Invoice</h2></div>
                <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                    <div className="grid grid-cols-2 gap-4">
                        <input name="clientName" value={newInvoice.clientName} onChange={handleInvoiceChange} placeholder="Client Name" className="p-2 border rounded" required />
                        <input name="clientEmail" type="email" value={newInvoice.clientEmail} onChange={handleInvoiceChange} placeholder="Client Email" className="p-2 border rounded" required />
                        <input name="issueDate" type="date" value={newInvoice.issueDate} onChange={handleInvoiceChange} className="p-2 border rounded" required />
                        <input name="dueDate" type="date" value={newInvoice.dueDate} onChange={handleInvoiceChange} className="p-2 border rounded" required />
                    </div>
                    <div className="pt-4 border-t">
                        <h3 className="font-semibold mb-2">Line Items</h3>
                        {newInvoice.items.map(item => (
                            <div key={item.id} className="grid grid-cols-12 gap-2 mb-2 items-center">
                                <input value={item.description} onChange={e => handleItemChange(item.id, 'description', e.target.value)} placeholder="Description" className="col-span-6 p-2 border rounded" required/>
                                <input value={item.quantity} onChange={e => handleItemChange(item.id, 'quantity', parseFloat(e.target.value))} type="number" placeholder="Qty" className="col-span-2 p-2 border rounded" required/>
                                <input value={item.rate} onChange={e => handleItemChange(item.id, 'rate', parseFloat(e.target.value))} type="number" placeholder="Rate" className="col-span-2 p-2 border rounded" required/>
                                <p className="col-span-1 text-right font-medium">₹{(item.quantity * item.rate).toLocaleString()}</p>
                                <button type="button" onClick={() => handleRemoveItem(item.id)} className="col-span-1 text-red-500 hover:text-red-700 disabled:opacity-50" disabled={newInvoice.items.length <= 1}><TrashIcon className="w-5 h-5 mx-auto"/></button>
                            </div>
                        ))}
                        <button type="button" onClick={handleAddItem} className="text-blue-600 font-semibold text-sm">+ Add Line Item</button>
                    </div>
                    <div className="text-right font-bold text-xl pt-4 border-t">Total: ₹{invoiceTotal.toLocaleString()}</div>
                </div>
                <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
                    <button type="button" onClick={handleCloseModal} className="bg-white font-semibold py-2 px-4 rounded-md border">Cancel</button>
                    <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Create Invoice</button>
                </div>
            </form>
        </div>
      )}
    </>
  );
};

export default InvoicesPage;