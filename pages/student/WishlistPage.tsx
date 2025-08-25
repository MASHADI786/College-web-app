
import React, { useState } from 'react';
import { StarIcon, TrashIcon } from '../../components/icons/Icons';

const initialWishlistItems = [
  { id: 1, type: 'Course', title: 'The Ultimate Guide to UI/UX Design', author: 'Creative School', image: 'https://img-c.udemycdn.com/course/480x270/3142166_cdaa_4.jpg' },
  { id: 2, type: 'Event', title: 'Global Tech Conference 2024', author: 'Tech Events Inc.', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80' },
  { id: 3, type: 'Course', title: 'Data Structures in Python', author: 'Michael Brown', image: 'https://img-c.udemycdn.com/course/480x270/2485240_d405_7.jpg' },
];

const WishlistPage: React.FC = () => {
  const [wishlist, setWishlist] = useState(initialWishlistItems);

  const handleRemove = (id: number) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <StarIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-black">Wishlist</h1>
          <p className="text-black mt-1">Manage courses and events you are interested in.</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border border-slate-200">
        {wishlist.length > 0 ? (
          <ul className="divide-y divide-slate-200">
            {wishlist.map((item) => (
              <li key={item.id} className="py-4 flex items-center space-x-4">
                <img src={item.image} alt={item.title} className="w-32 h-20 object-cover rounded-md" />
                <div className="flex-grow">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${item.type === 'Course' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                    {item.type}
                  </span>
                  <h3 className="font-semibold text-black mt-1">{item.title}</h3>
                  <p className="text-sm text-black">by {item.author}</p>
                </div>
                <div className="flex-shrink-0">
                  <button onClick={() => handleRemove(item.id)} className="p-2 rounded-md text-black hover:bg-red-100 hover:text-red-600 transition-colors">
                    <TrashIcon className="w-5 h-5" />
                  </button>
                  <button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm ml-2">
                    {item.type === 'Course' ? 'Add to Cart' : 'View Event'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-16">
            <StarIcon className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="mt-2 text-lg font-semibold text-black">Your Wishlist is Empty</h3>
            <p className="mt-1 text-sm text-black">Add courses and events to your wishlist to see them here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
