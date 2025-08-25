import React, { useState } from 'react';
import { PlusIcon, ClockIcon, TagIcon, GavelIcon, ListBulletIcon, TruckIcon } from '../../components/icons/Icons';


// --- Type Definitions ---
type ItemCategory = 'Course' | 'Asset' | 'Contract' | 'Accessory';
type BidStatus = 'Winning' | 'Outbid' | 'Won' | 'Lost';
type ShippingStatus = 'Pending' | 'Shipped';
type PaymentStatus = 'Unpaid' | 'Paid';

interface BidDetail {
  user: string;
  amount: number;
  date: string;
}

interface AuctionItem {
  id: number;
  title: string;
  category: ItemCategory;
  image: string;
  currentBid: number;
  timeLeft: string;
  bids: BidDetail[];
  sellerName: string;
  sellerAddress: string;
}

interface UserBid {
  id: number;
  itemId: number;
  itemName: string;
  bidAmount: number;
  bidDate: string;
  status: BidStatus;
  shippingStatus: ShippingStatus;
  paymentStatus: PaymentStatus;
}

// --- Initial Data ---
const initialAuctionItems: AuctionItem[] = [
  { id: 1, title: 'Unused MacBook Pro 16-inch', category: 'Accessory', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500', currentBid: 85000, timeLeft: '2d 4h remaining', bids: [{user: 'Jane D.', amount: 84500, date: '2024-08-15'}], sellerName: 'John Doe', sellerAddress: '123 Tech Lane, Silicon Valley, CA 94000' },
  { id: 2, title: 'Full Stack Web Development Course Access', category: 'Course', image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=500', currentBid: 1200, timeLeft: '1d 8h remaining', bids: [{user: 'You (Aditya S.)', amount: 900, date: '2024-08-14'}, {user: 'Mike P.', amount: 1200, date: '2024-08-15'}], sellerName: 'Online Courses Inc.', sellerAddress: '456 Web St, Internet City, World' },
  { id: 3, title: '3-Month Social Media Management Contract', category: 'Contract', image: 'https://images.unsplash.com/photo-1611162617213-6d22e701c1d5?w=500', currentBid: 40000, timeLeft: '5h 30m remaining', bids: [{user: 'Agency X', amount: 40000, date: '2024-08-16'}], sellerName: 'Marketing Pro', sellerAddress: '789 Social Ave, Ad Town, USA' },
  { id: 4, title: 'Vintage Leather Briefcase', category: 'Accessory', image: 'https://images.unsplash.com/photo-1590598848303-e5788e072c3c?w=500', currentBid: 5500, timeLeft: 'Auction Ended', bids: [{ user: 'You (Aditya S.)', amount: 5500, date: '2024-08-10' }], sellerName: 'Classic Goods', sellerAddress: '101 Old Street, Heritage City' }
];

const initialUserBids: UserBid[] = [
    { id: 1, itemId: 2, itemName: 'Full Stack Web Development Course Access', bidAmount: 900, bidDate: '2024-08-14', status: 'Outbid', shippingStatus: 'Pending', paymentStatus: 'Unpaid' },
    { id: 2, itemId: 4, itemName: 'Vintage Leather Briefcase', bidAmount: 5500, bidDate: '2024-08-10', status: 'Won', shippingStatus: 'Pending', paymentStatus: 'Unpaid' },
];


const BiddingHistoryPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'panel' | 'history'>('panel');
    const [auctionItems, setAuctionItems] = useState<AuctionItem[]>(initialAuctionItems);
    const [userBids, setUserBids] = useState<UserBid[]>(initialUserBids);
    
    const [isPlaceBidModalOpen, setPlaceBidModalOpen] = useState(false);
    const [isViewBidsModalOpen, setViewBidsModalOpen] = useState(false);
    const [isListModalOpen, setListModalOpen] = useState(false);
    const [isShippingModalOpen, setShippingModalOpen] = useState(false);
    
    const [selectedItem, setSelectedItem] = useState<AuctionItem | null>(null);
    const [selectedBid, setSelectedBid] = useState<UserBid | null>(null);

    const [newBidAmount, setNewBidAmount] = useState<string>('');
    const [error, setError] = useState<string>('');

    const [newItemData, setNewItemData] = useState({ title: '', category: 'Accessory' as ItemCategory, startingBid: '', imageUrl: '', sellerName: '', sellerAddress: '' });


    const handleOpenPlaceBidModal = (item: AuctionItem) => {
        setSelectedItem(item);
        setNewBidAmount('');
        setError('');
        setPlaceBidModalOpen(true);
    };
    
    const handleOpenViewBidsModal = (item: AuctionItem) => {
        setSelectedItem(item);
        setViewBidsModalOpen(true);
    };

    const handleOpenListModal = () => {
        setNewItemData({ title: '', category: 'Accessory', startingBid: '', imageUrl: '', sellerName: '', sellerAddress: '' });
        setListModalOpen(true);
    };

    const handleOpenShippingModal = (bid: UserBid) => {
        const item = auctionItems.find(i => i.id === bid.itemId);
        if (item) {
            setSelectedItem(item);
            setSelectedBid(bid);
            setShippingModalOpen(true);
        }
    };

    const closeModal = () => {
        setPlaceBidModalOpen(false);
        setViewBidsModalOpen(false);
        setListModalOpen(false);
        setShippingModalOpen(false);
        setSelectedItem(null);
        setSelectedBid(null);
    };

    const handleSubmitBid = () => {
        if (!selectedItem || !newBidAmount) return;
        
        const bidValue = parseFloat(newBidAmount);
        if (isNaN(bidValue) || bidValue <= selectedItem.currentBid) {
            setError(`Your bid must be higher than the current bid of ₹${selectedItem.currentBid.toLocaleString()}.`);
            return;
        }

        const today = new Date().toISOString().split('T')[0];

        setAuctionItems(prevItems =>
            prevItems.map(item =>
                item.id === selectedItem.id 
                    ? { ...item, currentBid: bidValue, bids: [...item.bids, { user: 'You (Aditya S.)', amount: bidValue, date: today }] } 
                    : item
            )
        );

        setUserBids(prevHistory => {
            const newHistory = prevHistory.map(bid => 
                (bid.itemId === selectedItem.id && bid.status === 'Winning') ? { ...bid, status: 'Outbid' as const } : bid
            );
            newHistory.unshift({ id: Date.now(), itemId: selectedItem.id, itemName: selectedItem.title, bidAmount: bidValue, bidDate: today, status: 'Winning', shippingStatus: 'Pending', paymentStatus: 'Unpaid' });
            return newHistory;
        });

        alert('Your bid has been placed successfully!');
        closeModal();
    };

    const handleListSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { title, category, startingBid, imageUrl, sellerName, sellerAddress } = newItemData;
        if (!title || !startingBid || !imageUrl || !sellerName || !sellerAddress) {
            alert("Please fill all fields.");
            return;
        }

        const newItem: AuctionItem = {
            id: Date.now(),
            title, category, image: imageUrl, sellerName, sellerAddress,
            currentBid: parseFloat(startingBid),
            timeLeft: '1w 0d remaining',
            bids: [{ user: 'Admin', amount: parseFloat(startingBid), date: new Date().toISOString().split('T')[0]}]
        };

        setAuctionItems(prev => [newItem, ...prev]);
        alert('Your item has been listed for auction!');
        closeModal();
    };

    const handleMarkAsShipped = (bidId: number) => {
        setUserBids(bids => bids.map(bid => bid.id === bidId ? { ...bid, shippingStatus: 'Shipped' } : bid));
        closeModal();
    };

    const handlePayWithCOD = (bidId: number) => {
        if (window.confirm('Are you sure you want to proceed with Cash on Delivery? This will mark the item as paid.')) {
            setUserBids(bids => bids.map(bid => bid.id === bidId ? { ...bid, paymentStatus: 'Paid' } : bid));
        }
    };


  return (
    <>
      <div className="space-y-8">
        <div className="flex justify-between items-start">
            <div className="flex items-center space-x-4">
                <GavelIcon className="w-10 h-10 text-slate-500" />
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Bidding & Auctions</h1>
                    <p className="text-slate-700 mt-1">Bid on courses, assets, contracts, and more.</p>
                </div>
            </div>
            <button onClick={handleOpenListModal} className="flex items-center bg-green-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
                <PlusIcon className="w-5 h-5 mr-2"/>
                List an Item for Auction
            </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                <button onClick={() => setActiveTab('panel')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${ activeTab === 'panel' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300' }`}>Bidding Panel</button>
                <button onClick={() => setActiveTab('history')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${ activeTab === 'history' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300' }`}>Your Bidding History</button>
            </nav>
        </div>

        {activeTab === 'panel' && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {auctionItems.map(item => (
                    <div key={item.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col group">
                        <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                        <div className="p-4 flex flex-col flex-grow">
                             <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 self-start">{item.category}</span>
                             <h3 className="font-bold text-slate-800 text-lg mt-2 group-hover:text-blue-600">{item.title}</h3>
                             <div className="mt-4 space-y-2 text-sm flex-grow">
                                <div className="flex items-center text-slate-600">
                                    <TagIcon className="w-4 h-4 mr-2" />
                                    Current Bid: <span className="font-bold text-green-600 ml-1">₹{item.currentBid.toLocaleString()}</span>
                                </div>
                                 <div className="flex items-center text-slate-600">
                                    <ClockIcon className="w-4 h-4 mr-2" />
                                    {item.timeLeft}
                                </div>
                             </div>
                              <div className="mt-4 space-y-2">
                                <button onClick={() => handleOpenPlaceBidModal(item)} className="w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors disabled:bg-slate-400" disabled={item.timeLeft === 'Auction Ended'}><GavelIcon className="w-5 h-5 mr-2" />Place Your Bid</button>
                                <button onClick={() => handleOpenViewBidsModal(item)} className="w-full flex items-center justify-center bg-slate-100 text-slate-700 font-semibold py-2 rounded-md hover:bg-slate-200 transition-colors text-sm"><ListBulletIcon className="w-4 h-4 mr-2" />View Bidding Details</button>
                              </div>
                        </div>
                    </div>
                ))}
             </div>
        )}

        {activeTab === 'history' && (
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 font-semibold">Item</th>
                                <th scope="col" className="px-6 py-3 font-semibold">Your Bid</th>
                                <th scope="col" className="px-6 py-3 font-semibold">Status</th>
                                <th scope="col" className="px-6 py-3 font-semibold">Shipping</th>
                                <th scope="col" className="px-6 py-3 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userBids.map(bid => (
                                <tr key={bid.id} className="bg-white border-b hover:bg-slate-50">
                                    <td className="px-6 py-4 font-medium text-slate-900">{bid.itemName}</td>
                                    <td className="px-6 py-4 font-medium text-slate-700">₹{bid.bidAmount.toLocaleString()}</td>
                                    <td className="px-6 py-4"><span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block ${ {'Winning': 'bg-green-100 text-green-800', 'Outbid': 'bg-red-100 text-red-800', 'Won': 'bg-blue-100 text-blue-800', 'Lost': 'bg-slate-100 text-slate-800'}[bid.status]}`}>{bid.status}</span></td>
                                    <td className="px-6 py-4"><span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block ${bid.shippingStatus === 'Shipped' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'}`}>{bid.shippingStatus}</span></td>
                                    <td className="px-6 py-4">
                                        {bid.status === 'Won' && bid.paymentStatus === 'Unpaid' && (
                                            <button onClick={() => handleOpenShippingModal(bid)} className="text-sm font-semibold text-blue-600 hover:underline">Pay & Manage Shipping</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}
      </div>

      {isPlaceBidModalOpen && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800">Place a Bid</h2>
              <p className="text-sm text-slate-600 mt-1">{selectedItem.title}</p>
            </div>
            <div className="p-6 space-y-4">
              <p>Current Bid: <span className="font-bold text-green-600">₹{selectedItem.currentBid.toLocaleString()}</span></p>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Your Bid (₹)</label>
                <input
                  type="number"
                  value={newBidAmount}
                  onChange={(e) => setNewBidAmount(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-md text-sm"
                  placeholder={`Enter amount > ₹${selectedItem.currentBid.toLocaleString()}`}
                />
                {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
              </div>
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
              <button onClick={closeModal} className="bg-white text-slate-700 font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
              <button onClick={handleSubmitBid} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Submit Bid</button>
            </div>
          </div>
        </div>
      )}

      {isViewBidsModalOpen && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800">Bidding History</h2>
              <p className="text-sm text-slate-600 mt-1">{selectedItem.title}</p>
            </div>
            <div className="p-6 max-h-80 overflow-y-auto">
              <ul className="divide-y divide-slate-200">
                {selectedItem.bids.slice().reverse().map((bid, index) => (
                  <li key={index} className="py-2 flex justify-between items-center">
                    <div>
                      <p className="font-medium text-slate-800">{bid.user}</p>
                      <p className="text-xs text-slate-500">{bid.date}</p>
                    </div>
                    <span className="font-semibold text-green-600">₹{bid.amount.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-slate-50 flex justify-end rounded-b-lg">
              <button onClick={closeModal} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Close</button>
            </div>
          </div>
        </div>
      )}

      {isListModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleListSubmit} className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800">List an Item for Auction</h2>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <input value={newItemData.title} onChange={e => setNewItemData({...newItemData, title: e.target.value})} placeholder="Item Title" className="w-full p-2 border border-slate-300 rounded-md" required />
              <select value={newItemData.category} onChange={e => setNewItemData({...newItemData, category: e.target.value as ItemCategory})} className="w-full p-2 border border-slate-300 rounded-md bg-white">
                <option>Accessory</option><option>Course</option><option>Contract</option><option>Asset</option>
              </select>
              <input value={newItemData.startingBid} onChange={e => setNewItemData({...newItemData, startingBid: e.target.value})} type="number" placeholder="Starting Bid (₹)" className="w-full p-2 border border-slate-300 rounded-md" required />
              <input value={newItemData.imageUrl} onChange={e => setNewItemData({...newItemData, imageUrl: e.target.value})} placeholder="Image URL" className="w-full p-2 border border-slate-300 rounded-md" required />
              <input value={newItemData.sellerName} onChange={e => setNewItemData({...newItemData, sellerName: e.target.value})} placeholder="Your Name (Seller)" className="w-full p-2 border border-slate-300 rounded-md" required />
              <textarea value={newItemData.sellerAddress} onChange={e => setNewItemData({...newItemData, sellerAddress: e.target.value})} placeholder="Your Shipping Address" className="w-full p-2 border border-slate-300 rounded-md" rows={3} required />
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
              <button type="button" onClick={closeModal} className="bg-white font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
              <button type="submit" className="bg-green-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-green-700">List Item</button>
            </div>
          </form>
        </div>
      )}

      {isShippingModalOpen && selectedItem && selectedBid && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800">Manage Shipping & Payment</h2>
              <p className="text-sm text-slate-600 mt-1">{selectedItem.title}</p>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="font-semibold text-slate-700">Shipping To:</h3>
              <div className="p-3 bg-slate-50 rounded-md text-sm">
                <p className="font-medium">{selectedItem.sellerName}</p>
                <p>{selectedItem.sellerAddress}</p>
              </div>
              <h3 className="font-semibold text-slate-700">Payment Details:</h3>
              <div className="p-3 bg-slate-50 rounded-md text-sm">
                <p>Total Amount: <span className="font-bold">₹{selectedBid.bidAmount.toLocaleString()}</span></p>
              </div>
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
              <button type="button" onClick={closeModal} className="bg-white font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
              <button onClick={() => handlePayWithCOD(selectedBid.id)} className="bg-yellow-500 text-white font-semibold py-2 px-4 rounded-md">Pay with Cash on Delivery</button>
              <button onClick={() => handleMarkAsShipped(selectedBid.id)} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md"><TruckIcon className="w-5 h-5 mr-2" />Mark as Shipped</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BiddingHistoryPage;
