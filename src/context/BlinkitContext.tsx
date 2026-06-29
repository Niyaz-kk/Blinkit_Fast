import React, { createContext, useContext, useReducer, type ReactNode } from "react";
import type {GroceryItem,CartItem,BlinkitState} from "../types/type"
import type { BlinkitAction } from "../types/type"


const blinkitReducer = (state: BlinkitState, action: BlinkitAction): BlinkitState => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.cart.find((item) => item.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return { ...state, cart: [...state.cart, { ...action.payload, quantity: 1 }] };
    }
    case "DECREMENT_CART": {
      const existing = state.cart.find((item) => item.id === action.payload);
      if (existing && existing.quantity > 1) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
          ),
        };
      }
      return { ...state, cart: state.cart.filter((item) => item.id !== action.payload) };
    }
    case "PLACE_ORDER":
      return { ...state, cart: [], orderPlaced: true };
    case "RESET_ORDER":
      return { ...state, orderPlaced: false };
    default:
      return state;
  }
};

const BlinkitContext = createContext<{ state: BlinkitState; dispatch: React.Dispatch<BlinkitAction> } | undefined>(undefined);

export const BlinkitProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(blinkitReducer, { cart: [], orderPlaced: false });
  return <BlinkitContext.Provider value={{ state, dispatch }}>{children}</BlinkitContext.Provider>;
};

export const useBlinkit = () => {
  const context = useContext(BlinkitContext);
  if (!context) throw new Error("useBlinkit must be used within BlinkitProvider");
  return context;
};
