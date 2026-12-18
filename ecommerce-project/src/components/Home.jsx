import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Banner from "./Banner";
import Products from "./Products.jsx";
import Cart from "./Cart.jsx";
import Wishlist from "./Wishlist.jsx";

const Home = () => {
  const handleScroll = () => {
    const section = document.getElementById("product-section");
    section.scrollIntoView({ behavior: "smooth" });
  };
  const [scroll, setScroll] = useState(false);
  const [cart,showCart]=useState(false); 
  const[wishlist,showWishlist]=useState(false);
  const [cartItems,setCartItems]=useState([]);
  const [wislistItems,setWishlistItems]=useState([]);

  const addToWishlist=(product)=>{
    setWishlistItems([...wislistItems, product])
  }

  const addToCart=(product)=>{
    const duplicateElement=cartItems.find(item=>item.id==product.id)

    if(duplicateElement){
      alert("Product is already added")
      return
    }
      setCartItems([...cartItems,product])
  }



  const handleShowCart=()=>{
    showCart(!cart)
    
  }
  const handleShowWishlist=()=>{
    showWishlist(!wishlist)
  }

  useEffect(() => {
    const changeNavigation = () => {
      setScroll(window.scrollY > 10);
    };
    window.addEventListener("scroll", changeNavigation);
  }, []);

  const [search, setSearch] = useState("");
  return (
    <div>
      <Navbar
        handleScroll={handleScroll}
        setSearch={setSearch}
        scroll={scroll}
        handleShowCart={handleShowCart}
        handleShowWishlist={handleShowWishlist}
      ></Navbar>
      <Banner />
      <Products search={search} addToCart={addToCart} addToWishlist={addToWishlist} />
      <Cart cart={cart} showCart={showCart} handleShowCart={handleShowCart} cartItems={cartItems}/>
      <Wishlist  wishlist={wishlist} handleShowWishlist={handleShowWishlist } wishlistItems={wislistItems}/>
    </div>
  );
};

export default Home;
