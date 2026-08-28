import { createContext, useContext, useState, useEffect } from 'react';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('debebe-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('debebe-wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('debebe-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('debebe-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);


  const addToCart = (product) => {
    const variantKey = `${product.id}-${product.selectedSize || ''}-${product.selectedColor || ''}`;
    
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => 
        `${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}` === variantKey
      );
      
      if (existingItem) {
        return prevItems.map((item) =>
          `${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}` === variantKey
            ? { ...item, quantity: item.quantity + (product.quantity || 1) }
            : item
        );
      }
      
      return [...prevItems, { ...product, quantity: product.quantity || 1 }];
    });

    // Auto-open cart drawer
    setIsCartOpen(true);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const removeFromCart = (variantKey) => {
    setCartItems((prevItems) => 
      prevItems.filter((item) => 
        `${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}` !== variantKey
      )
    );
  };

  const updateQuantity = (variantKey, quantity) => {
    if (quantity <= 0) {
      removeFromCart(variantKey);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        `${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}` === variantKey
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const addToWishlist = (product) => {
    setWishlist((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      return [...prev, product.id];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.includes(productId);
  };

  const wishlistCount = wishlist.length;

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartItemCount,
        subtotal,
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        wishlistCount,
        isCartOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
