import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Banner from "./Banner";
import Products from "./Products.jsx";

const Home = () => {
  const handleScroll = () => {
    const section = document.getElementById("product-section");
    section.scrollIntoView({ behavior: "smooth" });
  };
  const [scroll, setScroll] = useState(false);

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
      ></Navbar>
      <Banner />
      <Products search={search} />
    </div>
  );
};

export default Home;
