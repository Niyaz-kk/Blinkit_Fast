// src/routes/AppRoutes.tsx
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { QuickHome } from "../component/QuickHome";
import { OrderTracking } from "../component/OrderTracking";
import { Cart } from "../component/BlinkitCart";
import { BlinkitProvider, useBlinkit } from "../context/BlinkitContext";

const Navbar = () => {
    const { state } = useBlinkit(); 
    
    
    const totalItems = state?.cart?.reduce((acc, item) => acc + item.quantity, 0) || 0;

    return (
        <nav className="bg-white border-b sticky top-0 z-40 shadow-sm px-4 py-3">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-black tracking-tighter text-amber-500 flex items-center gap-1">
                    blink<span className="text-green-600">it</span> <span className="text-xs bg-green-600 text-white font-bold px-2 py-0.5 rounded-md">10 MINS</span>
                </Link>
                
                <span className="hidden sm:inline text-xs font-bold text-gray-500">📍 Delivering to: New Town, Kolkata</span>
                
                
                <Link 
                    to="/cart" 
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 transition shadow-sm"
                >
                    <span>🛒</span>
                    <span>My Cart</span>
                    {totalItems > 0 && (
                        <span className="bg-white text-green-700 text-xs px-2 py-0.5 rounded-full font-black animate-pulse">
                            {totalItems}
                        </span>
                    )}
                </Link>
            </div>
        </nav>
    );
};

export const AppRoutes = () => {
    return (
        <BlinkitProvider>
        <BrowserRouter>
            <Navbar />
            <div className="bg-gray-50 min-h-screen pb-12">
                <Routes>
                    <Route path="/" element={<QuickHome />} />
                    <Route path="/track" element={<OrderTracking />} />
                   
                    <Route path="/cart" element={<Cart />} /> 
                </Routes>
            </div>
        </BrowserRouter>
        </BlinkitProvider>
    );
};
