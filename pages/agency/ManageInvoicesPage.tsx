import React, { useState, useMemo } from 'react';
import { DocumentTextIcon, CreditCardIcon } from '../../components/icons/Icons';
import { invoicesData, Invoice, InvoiceStatus } from '../../data/invoices';
import { savedPaymentMethods } from '../../data/payments';

const ManageInvoicesPage: React.FC = () => {
    const [invoices, setInvoices] = useState<Invoice[]>(invoicesData);
    const [activeTab, setActiveTab] = useState<InvoiceStatus | 'All'>('Pending Review');
    const [isPayModalOpen, setIsPayModalOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

    const stats = useMemo(() => {
        const pending = invoices.filter(i => i.status === 'Pending Review');
        const overdue = invoices.filter(i => i.status === 'Overdue');
        return {
            pendingCount: pending.length,
            pendingValue: pending.reduce((sum, i) => sum + i.items.reduce((s, it) => s + it.rate * it.quantity, 0), 0),
            overdueCount: overdue.length,
        };
    }, [invoices]);
    
    const filteredInvoices = useMemo(() => {
        if (activeTab === 'All') return invoices;
        return invoices.filter(i => i.status === activeTab);
    }, [invoices, activeTab]);

    const handleUpdateStatus = (id: string, newStatus: InvoiceStatus) => {
        setInvoices(invoices.map(i => i.id === id ? { ...i, status: newStatus } : i));
    };

    const handlePayClick = (invoice: Invoice) => {
        setSelectedInvoice(invoice);
        setIsPayModalOpen(true);
    };

    const handleConfirmPayment = () => {
        if (!selectedInvoice) return;
        handleUpdateStatus(selectedInvoice.id, 'Paid');
        setIsPayModalOpen(false);
        setSelectedInvoice(null);
    };

    return (
        <>
            <div className="space-y-8">
                <div className="flex items-center space-x-4">
                    <DocumentTextIcon className="w-10 h-10 text-slate-500" />
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Manage Invoices</h1>
                        <p className="text-slate-700 dark:text-slate-400 mt-1">Review and process invoices submitted by freelancers.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard title="Pending Review" value={stats.pendingCount} />
                    <StatCard title="Pending Value" value={`₹${stats.pendingValue.toLocaleString()}`} />
                    <StatCard title="Overdue Invoices" value={stats.overdueCount} />
                </div>
                
                <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <div className="border-b border-slate-200 dark:border-slate-700">
                        <nav className="-mb-px flex space-x-6 px-4">
                            {(['Pending Review', 'Approved', 'Paid', 'Rejected'] as const).map(tab => (
                                <button key={tab} onClick={() => setActiveTab(tab)} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>{tab}</button>
                            ))}
                        </nav>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                                <tr>
                                    <th className="px-6 py-3 text-left">Invoice # / Freelancer</th>
                                    <th className="px-6 py-3 text-left">Dates</th>
                                    <th className="px-6 py-3 text-left">Amount</th>
                                    <th className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredInvoices.map(inv => (
                                    <tr key={inv.id} className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/50">
                                        <td className="px-6 py-4"><p className="font-bold text-slate-900 dark:text-white">{inv.invoiceNumber}</p><p>{inv.clientName}</p></td>
                                        <td className="px-6 py-4"><p>Issued: {inv.issueDate}</p><p>Due: {inv.dueDate}</p></td>
                                        <td className="px-6 py-4 font-semibold text-green-600">₹{inv.items.reduce((s,i) => s + i.rate*i.quantity, 0).toLocaleString()}</td>
                                        <td className="px-6 py-4 text-right">
                                            {inv.status === 'Pending Review' && <div className="space-x-2"><button onClick={() => handleUpdateStatus(inv.id, 'Approved')} className="text-xs font-semibold text-green-600">Approve</button><button onClick={() => handleUpdateStatus(inv.id, 'Rejected')} className="text-xs font-semibold text-red-600">Reject</button></div>}
                                            {inv.status === 'Approved' && <button onClick={() => handlePayClick(inv)} className="bg-blue-600 text-white font-semibold text-xs py-1 px-3 rounded-md">Pay Invoice</button>}
                                            {inv.status === 'Overdue' && <button onClick={() => handlePayClick(inv)} className="bg-red-600 text-white font-semibold text-xs py-1 px-3 rounded-md">Pay Overdue</button>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredInvoices.length === 0 && <p className="p-16 text-center text-slate-500">No invoices in this category.</p>}
                    </div>
                </div>
            </div>
             {isPayModalOpen && selectedInvoice && (
                <PaymentModal invoice={selectedInvoice} onConfirm={handleConfirmPayment} onCancel={() => setIsPayModalOpen(false)} />
            )}
        </>
    );
};

const StatCard: React.FC<{ title: string; value: string | number; }> = ({ title, value }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
    <p className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-2">{value}</p>
  </div>
);

const PaymentModal: React.FC<{
    invoice: Invoice;
    onConfirm: () => void;
    onCancel: () => void;
}> = ({ invoice, onConfirm, onCancel }) => {
    const total = invoice.items.reduce((s,i) => s + i.rate*i.quantity, 0);
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg">
                <div className="p-6 border-b dark:border-slate-700"><h2 className="text-xl font-semibold">Pay Invoice</h2></div>
                <div className="p-6 space-y-4">
                    <p>You are about to pay <span className="font-bold">₹{total.toLocaleString()}</span> to <span className="font-semibold">{invoice.clientName}</span> for Invoice #{invoice.invoiceNumber}.</p>
                    <div>
                        <label className="block text-sm font-medium mb-2">Select Payment Method</label>
                        <select className="w-full p-2 border rounded-md bg-white dark:bg-slate-700 dark:border-slate-600">
                            {savedPaymentMethods.map(m => <option key={m.id} value={m.id}>{m.details}</option>)}
                        </select>
                    </div>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 rounded-b-lg border-t dark:border-slate-700">
                    <button onClick={onCancel} className="bg-white dark:bg-slate-700 font-semibold py-2 px-4 rounded-md border dark:border-slate-600">Cancel</button>
                    <button onClick={onConfirm} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Confirm Payment</button>
                </div>
            </div>
        </div>
    );
};


export default ManageInvoicesPage;
