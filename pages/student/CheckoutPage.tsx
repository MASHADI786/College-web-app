
import React from 'react';
import { Course } from '../../App';
import { ShoppingCartIcon } from '../../components/icons/ShoppingCartIcon';
import { XMarkIcon } from '../../components/icons/XMarkIcon';
import { CreditCardIcon } from '../../components/icons/CreditCardIcon';
import { LockClosedIcon } from '../../components/icons/LockClosedIcon';

interface CheckoutPageProps {
  cart: Course[];
  onRemoveFromCart: (courseId: string) => void;
  onPurchase: () => void;
  setActivePage: (page: string) => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cart, onRemoveFromCart, onPurchase, setActivePage }) => {
  
  const total = cart.reduce((sum, course) => sum + course.price, 0);

  if (cart.length === 0) {
    return (
        <div className="text-center bg-white p-8 rounded-lg border border-slate-200">
            <ShoppingCartIcon className="w-16 h-16 text-slate-300 mx-auto" />
            <h1 className="text-2xl font-bold text-black mt-4">Your Cart is Empty</h1>
            <p className="text-black mt-2">Looks like you haven't added any courses to your cart yet.</p>
            <button onClick={() => setActivePage('Learning Paths')} className="mt-6 bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700">
                Explore Courses
            </button>
        </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-black">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left: Payment Details */}
        <div className="lg:col-span-2 bg-white p-8 rounded-lg border border-slate-200 space-y-6">
            <h2 className="text-xl font-semibold text-black">Payment Details</h2>
            <form className="space-y-4">
                <div>
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-black mb-1">Card Number</label>
                    <div className="relative">
                        <CreditCardIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input id="cardNumber" type="text" placeholder="•••• •••• •••• ••••" className="w-full p-3 pl-10 border border-slate-300 rounded-md" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label htmlFor="expiryDate" className="block text-sm font-medium text-black mb-1">Expiry Date</label>
                        <input id="expiryDate" type="text" placeholder="MM / YY" className="w-full p-3 border border-slate-300 rounded-md" />
                    </div>
                     <div>
                        <label htmlFor="cvc" className="block text-sm font-medium text-black mb-1">CVC / CVV</label>
                        <input id="cvc" type="text" placeholder="123" className="w-full p-3 border border-slate-300 rounded-md" />
                    </div>
                </div>
                 <div>
                    <label htmlFor="nameOnCard" className="block text-sm font-medium text-black mb-1">Name on Card</label>
                    <input id="nameOnCard" type="text" placeholder="Aditya Sharma" className="w-full p-3 border border-slate-300 rounded-md" />
                </div>
            </form>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-1 bg-white p-6 rounded-lg border border-slate-200">
            <h2 className="text-xl font-semibold text-black mb-4">Order Summary</h2>
            <div className="space-y-4">
                {cart.map(course => (
                    <div key={course.id} className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                            <img src={course.image} alt={course.title} className="w-16 h-10 object-cover rounded" />
                            <div>
                                <p className="text-sm font-semibold text-black leading-tight">{course.title}</p>
                                <p className="text-xs text-black">{course.instructor}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3">
                             <p className="text-sm font-semibold">₹{course.price.toLocaleString()}</p>
                             <button onClick={() => onRemoveFromCart(course.id)} className="text-slate-400 hover:text-red-500">
                                <XMarkIcon className="w-5 h-5" />
                             </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-6 pt-6 border-t border-slate-200">
                <div className="flex justify-between items-center">
                    <p className="text-lg font-bold text-black">Total:</p>
                    <p className="text-2xl font-bold text-black">₹{total.toLocaleString()}</p>
                </div>
                <button 
                    onClick={onPurchase}
                    className="w-full mt-4 flex items-center justify-center bg-blue-600 text-white font-bold py-3 rounded-md hover:bg-blue-700"
                >
                    <LockClosedIcon className="w-5 h-5 mr-2" />
                    Complete Purchase
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
