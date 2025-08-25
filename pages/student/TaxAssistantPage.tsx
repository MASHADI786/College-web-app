import React, { useState, useMemo } from 'react';
import { BuildingLibraryIcon } from '../../components/icons/BuildingLibraryIcon';
import { DownloadIcon } from '../../components/icons/DownloadIcon';

// Declare external libraries to TypeScript
declare var jspdf: any;

const TaxAssistantPage: React.FC = () => {
    const [income, setIncome] = useState(1200000);
    const [expenses, setExpenses] = useState(250000);
    const [investments, setInvestments] = useState(150000);
    const [filingStatus, setFilingStatus] = useState('individual');

    const { taxableIncome, estimatedTax, effectiveTaxRate } = useMemo(() => {
        const grossIncome = income || 0;
        const totalDeductions = (expenses || 0) + (investments || 0);
        const finalTaxableIncome = Math.max(0, grossIncome - totalDeductions);

        // Simplified tax calculation based on New Tax Regime for FY 2023-24 (AY 2024-25)
        let tax = 0;
        if (finalTaxableIncome > 300000) {
            if (finalTaxableIncome <= 600000) {
                tax = (finalTaxableIncome - 300000) * 0.05;
            } else if (finalTaxableIncome <= 900000) {
                tax = 15000 + (finalTaxableIncome - 600000) * 0.10;
            } else if (finalTaxableIncome <= 1200000) {
                tax = 45000 + (finalTaxableIncome - 900000) * 0.15;
            } else if (finalTaxableIncome <= 1500000) {
                tax = 90000 + (finalTaxableIncome - 1200000) * 0.20;
            } else {
                tax = 150000 + (finalTaxableIncome - 1500000) * 0.30;
            }
        }
        
        // Note: Health & Education Cess of 4% is usually added. Simplified for this demo.
        const finalTax = tax;
        const rate = grossIncome > 0 ? ((finalTax / grossIncome) * 100).toFixed(2) : '0.00';

        return {
            taxableIncome: finalTaxableIncome,
            estimatedTax: finalTax,
            effectiveTaxRate: rate
        };
    }, [income, expenses, investments, filingStatus]);
    
    const handleDownloadPdf = () => {
        const { jsPDF } = jspdf;
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text("Freelancer Tax Estimation Summary", 20, 20);

        doc.setFontSize(12);
        doc.text(`Report Generated: ${new Date().toLocaleDateString()}`, 20, 30);

        doc.setLineWidth(0.5);
        doc.line(20, 35, 190, 35);

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text("Your Inputs", 20, 45);
        
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text(`Annual Income: ₹${income.toLocaleString()}`, 20, 55);
        doc.text(`Business Expenses: ₹${expenses.toLocaleString()}`, 20, 62);
        doc.text(`Tax-Saving Investments: ₹${investments.toLocaleString()}`, 20, 69);
        
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text("Estimated Results", 20, 85);

        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text(`Taxable Income: ₹${taxableIncome.toLocaleString()}`, 20, 95);
        doc.text(`Estimated Tax Liability: ₹${estimatedTax.toLocaleString()}`, 20, 102);
        doc.text(`Effective Tax Rate: ${effectiveTaxRate}%`, 20, 109);

        doc.save("Tax-Summary.pdf");
    };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <BuildingLibraryIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Tax Assistant</h1>
          <p className="text-slate-500 mt-1">Get help with tax estimation and preparation for your freelance income.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Left Section: Calculator & Tips */}
        <div className="lg:col-span-3 space-y-8">
            <div className="bg-white p-6 rounded-lg border border-slate-200">
                <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-4 mb-6">Tax Calculator</h2>
                <div className="space-y-4">
                     <div>
                        <label htmlFor="annualIncome" className="block text-sm font-medium text-slate-700 mb-1">Annual Income (₹)</label>
                        <input type="number" id="annualIncome" value={income} onChange={e => setIncome(parseFloat(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
                    </div>
                     <div>
                        <label htmlFor="businessExpenses" className="block text-sm font-medium text-slate-700 mb-1">Business Expenses (₹)</label>
                        <input type="number" id="businessExpenses" value={expenses} onChange={e => setExpenses(parseFloat(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
                    </div>
                     <div>
                        <label htmlFor="taxInvestments" className="block text-sm font-medium text-slate-700 mb-1">Tax-Saving Investments (e.g., 80C)</label>
                        <input type="number" id="taxInvestments" value={investments} onChange={e => setInvestments(parseFloat(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md text-sm" />
                    </div>
                     <div>
                        <label htmlFor="filingStatus" className="block text-sm font-medium text-slate-700 mb-1">Filing Status (New Regime)</label>
                        <select id="filingStatus" value={filingStatus} onChange={e => setFilingStatus(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white">
                            <option value="individual">Individual &lt; 60 years</option>
                            <option value="senior">Senior Citizen (60-80 years)</option>
                            <option value="super-senior">Super Senior Citizen (&gt; 80 years)</option>
                        </select>
                    </div>
                </div>
            </div>
             <div className="bg-white p-6 rounded-lg border border-slate-200">
                <h2 className="text-lg font-semibold text-slate-800 mb-4">Tax-Saving Tips for Freelancers</h2>
                <ul className="list-disc list-inside space-y-2 text-sm text-slate-600">
                    <li>Claim all valid business expenses like software subscriptions, co-working space rent, and equipment depreciation.</li>
                    <li>Utilize deductions under Section 80C, 80D (health insurance), and 80G (donations).</li>
                    <li>Pay advance tax in quarterly installments to avoid penalties.</li>
                    <li>Consider registering for GST if your annual turnover exceeds the threshold.</li>
                </ul>
            </div>
        </div>

        {/* Right Section: Results */}
        <div className="lg:col-span-2 sticky top-8">
            <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-md">
                 <h2 className="text-lg font-semibold text-slate-800 text-center mb-6">Your Estimated Tax Summary</h2>
                 <div className="space-y-5">
                    <div className="text-center p-4 bg-slate-50 rounded-md">
                        <p className="text-sm font-medium text-slate-500">Taxable Income</p>
                        <p className="text-3xl font-bold text-slate-800 mt-1">₹{taxableIncome.toLocaleString()}</p>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-md">
                        <p className="text-sm font-medium text-red-700">Estimated Tax Liability</p>
                        <p className="text-3xl font-bold text-red-600 mt-1">₹{estimatedTax.toLocaleString()}</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-md">
                        <p className="text-sm font-medium text-blue-700">Effective Tax Rate</p>
                        <p className="text-3xl font-bold text-blue-600 mt-1">{effectiveTaxRate}%</p>
                    </div>
                 </div>
                 <p className="text-xs text-slate-400 text-center mt-6">
                    Disclaimer: This is an estimation based on the New Tax Regime. Consult a financial advisor for accurate tax planning.
                 </p>
                 <div className="mt-6 pt-6 border-t border-slate-200">
                    <button onClick={handleDownloadPdf} className="w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-md hover:bg-blue-700 transition-colors">
                        <DownloadIcon className="w-5 h-5 mr-2" />
                        Download Summary as PDF
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TaxAssistantPage;
