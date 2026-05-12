// import { createContext, useContext, useState } from "react";
// import type { Plant } from "../data/plants";

// interface CartItem extends Plant {
//   quantity: number;
// }

// interface CartContextType {
//   cart: CartItem[];
//   addToCart: (plant: Plant, qty: number) => void;
// }

// const CartContext = createContext<CartContextType | null>(null);

// export const CartProvider = ({ children }: { children: React.ReactNode }) => {
//   const [cart, setCart] = useState<CartItem[]>([]);

//   const addToCart = (plant: Plant, qty: number) => {
//     setCart((prev) => {
//       const exist = prev.find((item) => item.id === plant.id);
//       if (exist) {
//         return prev.map((item) =>
//           item.id === plant.id
//             ? { ...item, quantity: item.quantity + qty }
//             : item
//         );
//       }
//       return [...prev, { ...plant, quantity: qty }];
//     });
//   };

//   return (
//     <CartContext.Provider value={{ cart, addToCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext)!;

import { createContext, useContext, useState, useEffect } from "react";
import type { Plant } from "../data/plants";

export interface CartItem extends Plant {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (plant: Plant, qty: number) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, qty: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("cart");
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (plant: Plant, qty: number) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === plant.id);
      if (exist) {
        return prev.map((item) =>
          item.id === plant.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { ...plant, quantity: qty }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, qty: number) => {
    if (qty <= 0) return removeFromCart(id);
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext)!;