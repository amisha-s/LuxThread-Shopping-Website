import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Banner from "./Banner";
import Products from "./Products.jsx";
import Cart from "./Cart.jsx";
import Wishlist from "./Wishlist.jsx";
import OrderSummery from "./OrderSummery.jsx";
import OrderPlace from "./OrderPlace.jsx";

const Home = () => {
  const handleScroll = () => {
    const section = document.getElementById("product-section");
    section.scrollIntoView({ behavior: "smooth" });
  };
  const [scroll, setScroll] = useState(false);
  const [cart, showCart] = useState(false);
  const [wishlist, showWishlist] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    const storeItem = localStorage.getItem("cart");
    return storeItem ? JSON.parse(storeItem) : [];
  });
  const [wislistItems, setWishlistItems] = useState(()=>{
    const storeWishlistItems=localStorage.getItem('wishlist')
    return storeWishlistItems ? JSON.parse(storeWishlistItems) : []
  });
  const [orderTotal, setOrderTotal] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToWishlist = (product) => {
    const duplicateElement = wislistItems.find((item) => item.id == product.id);
    if (duplicateElement) {
      setWishlistItems(wislistItems.filter((item) => item.id !== product.id));
    } else {
      const addDate = new Date().toLocaleDateString("en-GB");
      setWishlistItems([...wislistItems, { ...product, addDate }]);
    }
  };

  const addToCart = (product) => {
    const duplicateElement = cartItems.find((item) => item.id == product.id);

    if (duplicateElement) {
      alert("Product is already added");
      return;
    }
    setCartItems([...cartItems, { ...product, quantity: 1 }]);
  };

  const incrementQuantity = (product) => {
    setCartItems(
      cartItems.map((item) =>
        item.id == product.id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decrementQuantity = (product) => {
    setCartItems(
      cartItems.map((item) => {
        return item.id === product.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item;
      }),
    );
  };

  const subTotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const shippingFee = totalItems * 2;
  const totalOrder = subTotal + shippingFee;

  const removeItem = (product) => {
    setCartItems(cartItems.filter((item) => item.id !== product.id));
  };

  const handleShowCart = () => {
    showCart(!cart);
  };
  const handleShowWishlist = () => {
    showWishlist(!wishlist);
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  useEffect(() => {
    const changeNavigation = () => {
      setScroll(window.scrollY > 10);
    };
    window.addEventListener("scroll", changeNavigation);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
    localStorage.setItem("wishlist",JSON.stringify(wislistItems));
  }, [cartItems , wislistItems]);

  const [search, setSearch] = useState("");
  return (
    <div>
      <Navbar
        handleScroll={handleScroll}
        setSearch={setSearch}
        scroll={scroll}
        handleShowCart={handleShowCart}
        handleShowWishlist={handleShowWishlist}
        cartItems={cartItems}
        totalItems={totalItems}
        wislistItems={wislistItems}
      ></Navbar>
      <Banner />
      <Products
        search={search}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
        wishlistItems={wislistItems}
      />
      <Cart
        cart={cart}
        showCart={showCart}
        handleShowCart={handleShowCart}
        cartItems={cartItems}
        removeItem={removeItem}
        incrementQuantity={incrementQuantity}
        decrementQuantity={decrementQuantity}
        subTotal={subTotal}
        totalOrder={totalOrder}
        shippingFee={shippingFee}
        setOrderTotal={setOrderTotal}
      />
      <Wishlist
        wishlist={wishlist}
        handleShowWishlist={handleShowWishlist}
        wishlistItems={wislistItems}
        addToCart={addToCart}
        clearWishlist={clearWishlist}
      />

      {orderTotal && (
        <OrderSummery
          cartItems={cartItems}
          shippingFee={shippingFee}
          totalOrder={totalOrder}
          totalItems={totalItems}
          setOrderTotal={setOrderTotal}
          setOrderPlaced={setOrderPlaced}
          setCartItems={setCartItems}
        />
      )}
      {orderPlaced && <OrderPlace setOrderPlaced={setOrderPlaced} />}
    </div>
  );
};

export default Home;
