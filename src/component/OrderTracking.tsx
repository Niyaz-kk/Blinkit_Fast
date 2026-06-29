import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useBlinkit } from "../context/BlinkitContext";

export const OrderTracking = () => {
  const { state, dispatch } = useBlinkit();
  const [timeLeft, setTimeLeft] = useState(60); // 10 minutes mapped to 600 seconds
  const navigate = useNavigate();

  useEffect(() => {
    if (!state.orderPlaced) {
      navigate("/");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [state.orderPlaced, navigate]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleBack = () => {
    dispatch({ type: "RESET_ORDER" });
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-white border p-8 rounded-3xl shadow-xl text-center space-y-6">
     
      <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto ${timeLeft > 0 ? 'bg-green-100 animate-bounce' : 'bg-blue-100'}`}>
        <span className="text-4xl">{timeLeft > 0 ? "🚴" : "🎁"}</span>
      </div>

      <h2 className="text-2xl font-black text-gray-800">
        {timeLeft > 0 ? "Order Placed Successfully!" : "Order Delivered!"}
      </h2>
      
      <p className="text-gray-500 text-sm">
        {timeLeft > 0 
          ? "Our delivery executive is arriving at your location shortly." 
          : "Your order has been safely handed over to you. Enjoy!"}
      </p>
      
      <div className={`${timeLeft > 0 ? 'bg-gray-900 text-green-400' : 'bg-green-600 text-white'} py-6 rounded-2xl transition-colors duration-500`}>
        {timeLeft > 0 ? (
          <>
            <p className="text-xs uppercase font-bold tracking-widest text-gray-400">Arriving In</p>
            <h1 className="text-5xl font-mono font-black mt-1">{formatTime(timeLeft)} Mins</h1>
          </>
        ) : (
          <>
            <p className="text-xs uppercase font-bold tracking-widest text-green-100">Status</p>
            <h1 className="text-2xl font-black mt-1">Successfully Delivered 🎉</h1>
          </>
        )}
      </div>

      <button onClick={handleBack} className="w-full bg-gray-100 text-gray-800 font-bold py-3 rounded-xl hover:bg-gray-200 transition">
        {timeLeft > 0 ? "Order More Items" : "Go Back to Shopping"}
      </button>
    </div>
  );
};
