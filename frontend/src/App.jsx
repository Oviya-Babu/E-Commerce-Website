import { useEffect, useState } from "react";
import { useToast } from "./components/Toast/ToastContext";
import { Navigate, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import MiniCart from "./components/MiniCart/MiniCart";
import BackButton from "./components/BackButton/BackButton";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

function App() {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const savedCurrentUser = localStorage.getItem("currentUser");
    return savedCurrentUser ? JSON.parse(savedCurrentUser) : null;
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const cartCount = cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
  const [miniCartOpen, setMiniCartOpen] = useState(false);

  function toggleMiniCart() {
    setMiniCartOpen((v) => !v);
  }
  const addToast = useToast();

  function saveAuthSession(userData, token) {
    localStorage.setItem("currentUser", JSON.stringify(userData));
    localStorage.setItem("token", token);
    setCurrentUser(userData);
  }

  function logoutUser() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
    setCurrentUser(null);
  }

  function addToCart(product, quantity = 1) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item._id === product._id);

      if (existingItem) {
        return currentItems.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...currentItems, { ...product, quantity }];
    });
    if (addToast) {
      addToast(`Added ${quantity} x ${product.name} to cart.`, "success");
    }
  }

  function increaseQuantity(productId) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item._id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseQuantity(productId) {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item._id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item._id !== productId)
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  function protectPage(page) {
    if (!currentUser) {
      return <Navigate to="/login" replace />;
    }

    return page;
  }

  return (
    <>
      <Navbar cartCount={cartCount} currentUser={currentUser} onToggleCart={toggleMiniCart} />

      {/* Mini cart rendered at top-level so it overlays pages */}
      <MiniCart
        open={miniCartOpen}
        onClose={() => setMiniCartOpen(false)}
        items={cartItems}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
        onGoToCart={() => {
          setMiniCartOpen(false);
          window.location.href = "/cart";
        }}
      />

      <main className="page-container">
        <BackButton />
        <Routes>
          <Route
            path="/"
            element={currentUser ? <Home /> : <Navigate to="/register" replace />}
          />
          <Route
            path="/register"
            element={
              currentUser ? (
                <Navigate to="/" replace />
              ) : (
                <Register onAuthSuccess={saveAuthSession} />
              )
            }
          />
          <Route
            path="/login"
            element={
              currentUser ? (
                <Navigate to="/" replace />
              ) : (
                <Login onAuthSuccess={saveAuthSession} />
              )
            }
          />
          <Route path="/products" element={protectPage(<Products />)} />
          <Route
            path="/products/:id"
            element={protectPage(<ProductDetails onAddToCart={addToCart} />)}
          />
          <Route
            path="/cart"
            element={protectPage(
              <Cart
                cartItems={cartItems}
                onIncrease={increaseQuantity}
                onDecrease={decreaseQuantity}
                onRemove={removeFromCart}
                onClearCart={clearCart}
              />
            )}
          />
          <Route
            path="/profile"
            element={protectPage(
              <Profile currentUser={currentUser} onLogout={logoutUser} />
            )}
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
