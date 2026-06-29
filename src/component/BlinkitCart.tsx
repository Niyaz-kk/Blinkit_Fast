import React from "react";
import { useNavigate } from "react-router-dom";
import { useBlinkit } from "../context/BlinkitContext";

export const Cart = () => {
  const { state, dispatch } = useBlinkit();
  const navigate = useNavigate();

  const totalItems = state.cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 15 ? 0 : 2; 
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = () => {
    dispatch({ type: "PLACE_ORDER" });
    navigate("/track");
  };


  if (state.cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto my-20 p-8 text-center space-y-6 bg-white rounded-3xl border border-gray-100 shadow-md">
        <div className="text-7xl">🛒</div>
        <h2 className="text-3xl font-black text-gray-800">Your cart is empty</h2>
        <p className="text-gray-500 text-base">Add items from the store to unlock superfast 10-minute delivery!</p>
        <button
          onClick={() => navigate("/")}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-4 text-base rounded-2xl transition shadow-md"
        >
          GO TO STORE
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 md:py-10 grid grid-cols-1 md:grid-cols-3 gap-8 pb-28">
     
      <div className="md:col-span-2 space-y-5">
        <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
          <h2 className="text-xl font-black text-gray-800">Review Items ({totalItems})</h2>
          <button 
            onClick={() => navigate("/")} 
            className="text-green-600 hover:text-green-700 font-bold text-base"
          >
            + Add More
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-100 overflow-hidden">
          {state.cart.map((item) => (
            <div key={item.id} className="p-5 flex gap-5 items-center justify-between">
             
              <div className="flex gap-4 items-center flex-1 min-w-0">
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  className="w-24 h-24 object-contain bg-gray-50 rounded-2xl flex-shrink-0 border border-gray-100 p-1" 
                />
                <div className="min-w-0 space-y-1">
                  <h4 className="font-black text-gray-800 text-base md:text-lg truncate">{item.title}</h4>
                  <p className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md uppercase font-bold w-fit capitalize">{item.category}</p>
                  <p className="font-black text-green-700 text-base md:text-lg mt-1">${item.price}</p>
                </div>
              </div>

              
              <div className="flex items-center bg-green-600 text-white rounded-xl font-bold overflow-hidden h-fit flex-shrink-0 shadow-xs">
                <button 
                  onClick={() => dispatch({ type: "DECREMENT_CART", payload: item.id })} 
                  className="px-4 py-2.5 bg-green-700 hover:bg-green-800 text-lg transition font-black"
                >
                  -
                </button>
                <span className="px-4 text-sm md:text-base w-10 text-center font-black">{item.quantity}</span>
                <button 
                  onClick={() => dispatch({ type: "ADD_TO_CART", payload: item })} 
                  className="px-4 py-2.5 bg-green-700 hover:bg-green-800 text-lg transition font-black"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    
      <div className="md:col-span-1 space-y-5">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-5 sticky top-24">
          <h3 className="font-black text-gray-800 text-base uppercase tracking-wider">Bill Details</h3>
          
          <div className="space-y-3 text-base text-gray-600">
            <div className="flex justify-between">
              <span>Item Total</span>
              <span className="font-bold text-gray-800">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charge</span>
              <span className="font-bold text-gray-800">
                {deliveryFee === 0 ? <span className="text-green-600 font-black">FREE</span> : `$${deliveryFee}`}
              </span>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
            <span className="font-black text-gray-800 text-lg">To Pay</span>
            <span className="font-black text-gray-900 text-2xl">${grandTotal.toFixed(2)}</span>
          </div>

         
          <button
            onClick={handleCheckout}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-black text-base transition shadow-md flex justify-between items-center px-5"
          >
            <span>Proceed to Pay</span>
            <span className="text-lg">${grandTotal.toFixed(2)} ➔</span>
          </button>
        </div>
      </div>
    </div>
  );
};
