import React, { useState, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useFetchGroceries } from "../hooks/Groceries";
import { useBlinkit } from "../context/BlinkitContext";
import type { GroceryItem } from "../types/type";

export const QuickHome = () => {
  const { items = [], loading } = useFetchGroceries();
  const { state, dispatch } = useBlinkit();
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");


  const [selectedProduct, setSelectedProduct] = useState<GroceryItem | null>(null);

  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const categories = ["all", "groceries", "beauty", "fragrances"];

  const filteredItems = useMemo(() => {
    if (!items) return [];
    return items.filter((item) => {
      const matchesCat = selectedCat === "all" || item.category === selectedCat;
      const matchesSearch = item.title?.toLowerCase().includes(search.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [items, search, selectedCat]);

  if (loading) return <div className="text-center py-20 font-bold text-green-600">Loading essentials... Delivering in 10 mins!</div>;

  return (
    <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 md:grid-cols-4 gap-6 pb-24">

      <div className="md:col-span-1 space-y-2 md:sticky md:top-24 h-fit">
        <h3 className="hidden md:block font-black text-gray-700 text-sm uppercase tracking-wider mb-4">
          Categories
        </h3>

        <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible no-scrollbar pb-2 md:pb-0 scroll-smooth snap-x">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`whitespace-nowrap md:w-full text-left px-4 py-2.5 md:p-3 rounded-xl font-bold capitalize transition flex-shrink-0 snap-center text-sm md:text-base
          ${selectedCat === cat
                  ? "bg-green-100 text-green-700 border-b-2 md:border-b-0 md:border-l-4 border-green-600"
                  : "bg-white hover:bg-gray-100 text-gray-600 border border-gray-100 md:border-none shadow-xs md:shadow-none"
                }`}
            >
              {cat === "all" ? "All Items" : cat}
            </button>
          ))}
        </div>
      </div>


      <div className="md:col-span-3 space-y-6">
  
        <div className="bg-amber-400 p-4 rounded-2xl flex gap-2 items-center shadow-sm">
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search milk, shampoo or fresh daily groceries..."
            className="w-full p-3 rounded-xl border-none outline-none text-gray-800 font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            onClick={() => searchInputRef.current?.focus()}
            className="bg-black text-white px-5 py-3 rounded-xl font-bold text-sm whitespace-nowrap"
          >
            Search
          </button>
        </div>

        {/* Products Grid with Fallback Conditional Check */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {filteredItems.length === 0 ? (
           
            <div className="col-span-2 sm:col-span-3 bg-white p-10 rounded-2xl border border-gray-100 text-center space-y-3 shadow-xs">
              <div className="text-5xl animate-bounce">🔍</div>
              <h3 className="text-xl font-black text-gray-800">No Items Found</h3>
              <p className="text-gray-400 text-xs max-w-xs mx-auto">
                We couldn't find anything matching "{search}". Try checking for typos or clear the search to view all essentials!
              </p>
              <button
                onClick={() => { setSearch(""); setSelectedCat("all"); }}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-4 py-2 rounded-xl transition mt-2"
              >
                Clear Search
              </button>
            </div>
          ) : (
         
            filteredItems.map((product) => {
              const cartItem = state.cart.find((c) => c.id === product.id);
              return (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between cursor-pointer hover:shadow-md transition"
                >
                  <img src={product.thumbnail} alt={product.title} className="w-full h-32 object-contain bg-gray-50 rounded-xl mb-2" />
                  <div>
                    <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full uppercase font-bold">{product.category}</span>
                    <h4 className="font-bold text-gray-800 text-sm mt-1 line-clamp-1">{product.title}</h4>
                    <p className="text-xs text-gray-400">10 MINS</p>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="font-black text-gray-900">${product.price}</span>

                    {cartItem ? (
                      <div
                        className="flex items-center bg-green-600 text-white rounded-lg font-bold overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button onClick={() => dispatch({ type: "DECREMENT_CART", payload: product.id })} className="px-2 py-1 bg-green-700 hover:bg-green-800">-</button>
                        <span className="px-3 text-xs">{cartItem.quantity}</span>
                        <button onClick={() => dispatch({ type: "ADD_TO_CART", payload: product })} className="px-2 py-1 bg-green-700 hover:bg-green-800">+</button>
                      </div>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch({ type: "ADD_TO_CART", payload: product });
                        }}
                        className="border border-green-600 text-green-600 hover:bg-green-50 text-xs font-bold px-4 py-1.5 rounded-lg"
                      >
                        ADD
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold w-8 h-8 rounded-full flex items-center justify-center text-sm"
            >
              ✕
            </button>

            <img src={selectedProduct.thumbnail} alt={selectedProduct.title} className="w-full h-64 object-contain bg-gray-50 rounded-2xl mb-4" />
            <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full uppercase font-black">{selectedProduct.category}</span>
            <h2 className="text-xl font-black text-gray-900 mt-2">{selectedProduct.title}</h2>
            <p className="text-sm text-gray-400 mt-1">10 MINS DELIVERY</p>

            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
              <span className="text-2xl font-black text-gray-900">${selectedProduct.price}</span>


              {state.cart.find((c) => c.id === selectedProduct.id) ? (
                <div className="flex items-center bg-green-600 text-white rounded-lg font-bold overflow-hidden">
                  <button onClick={() => dispatch({ type: "DECREMENT_CART", payload: selectedProduct.id })} className="px-3 py-1.5 bg-green-700 hover:bg-green-800">-</button>
                  <span className="px-4 text-sm">{state.cart.find((c) => c.id === selectedProduct.id)?.quantity}</span>
                  <button onClick={() => dispatch({ type: "ADD_TO_CART", payload: selectedProduct })} className="px-3 py-1.5 bg-green-700 hover:bg-green-800">+</button>
                </div>
              ) : (
                <button
                  onClick={() => dispatch({ type: "ADD_TO_CART", payload: selectedProduct })}
                  className="bg-green-600 text-white hover:bg-green-700 text-xs font-bold px-6 py-2.5 rounded-lg shadow"
                >
                  ADD TO CART
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {state.cart.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-green-700 text-white px-6 py-4 rounded-2xl w-11/12 max-w-2xl flex justify-between items-center shadow-2xl z-50 animate-pulse">
          <div>
            <p className="font-black text-sm">{state.cart.reduce((a, b) => a + b.quantity, 0)} Items Added</p>
            <p className="text-xs text-green-200">Total: ${state.cart.reduce((a, b) => a + b.price * b.quantity, 0)}</p>
          </div>

          <button
            onClick={() => navigate("/cart")}
            className="bg-white text-green-700 px-5 py-2.5 rounded-xl font-black text-sm hover:bg-gray-100 transition"
          >
            View Cart ➔
          </button>
        </div>
      )}
    </div>
  );
};
