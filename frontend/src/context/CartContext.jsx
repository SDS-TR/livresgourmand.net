import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

export const CartContext = createContext(null);

const CART_KEY = 'cart';
const CART_TIME_KEY = 'cart_updated_at';
const INACTIVITY_MS = 30 * 60 * 1000;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const updatedAt = Number(sessionStorage.getItem(CART_TIME_KEY) || 0);
    if (Date.now() - updatedAt > INACTIVITY_MS) {
      sessionStorage.removeItem(CART_KEY);
      sessionStorage.removeItem(CART_TIME_KEY);
      return [];
    }
    const stored = sessionStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  });
  const [feedback, setFeedback] = useState(null);
  const timerRef = useRef(null);

  const touchCart = () => {
    sessionStorage.setItem(CART_TIME_KEY, String(Date.now()));
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCartItems([]);
      sessionStorage.removeItem(CART_KEY);
      sessionStorage.removeItem(CART_TIME_KEY);
      showFeedback('info', 'Panier expiré après 30 minutes d\'inactivité.');
    }, INACTIVITY_MS);
  };

  useEffect(() => {
    sessionStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    if (cartItems.length) touchCart();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [cartItems]);

  const showFeedback = (type, message) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 4000);
  };

  const addToCart = (product, quantity = 1) => {
    const stock = Number(product.stock ?? 0);
    if (stock <= 0) {
      showFeedback('danger', `${getTitre(product)} est en rupture de stock.`);
      return { ok: false };
    }

    const existing = cartItems.find((item) => item.id === product.id);
    const currentQty = existing ? existing.quantity : 0;

    if (currentQty + quantity > stock) {
      showFeedback('warning', `Stock limité (${stock}).`);
      return { ok: false };
    }

    setCartItems((prev) => {
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });

    showFeedback('success', `${getTitre(product)} ajouté au panier.`);
    return { ok: true };
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    showFeedback('info', 'Article retiré du panier.');
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const item = cartItems.find((i) => i.id === productId);
    const stock = Number(item?.stock ?? 0);
    if (stock > 0 && quantity > stock) {
      showFeedback('warning', `Quantité maximale : ${stock}.`);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === productId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    sessionStorage.removeItem(CART_KEY);
    sessionStorage.removeItem(CART_TIME_KEY);
    showFeedback('info', 'Panier vidé.');
  };

  const cartTotal = useMemo(
    () => cartItems.reduce((t, i) => t + Number(i.price) * i.quantity, 0),
    [cartItems]
  );

  const totalItems = useMemo(
    () => cartItems.reduce((t, i) => t + i.quantity, 0),
    [cartItems]
  );

  const value = useMemo(
    () => ({
      cartItems,
      cartTotal,
      totalItems,
      feedback,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      showFeedback,
    }),
    [cartItems, cartTotal, totalItems, feedback]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

const getTitre = (book) => book?.name || 'Ouvrage';

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart doit être utilisé dans CartProvider');
  return context;
};
