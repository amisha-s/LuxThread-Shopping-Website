import React, { useState } from "react";
import products from "./products.js";
import { GoHeartFill } from "react-icons/go";

const Products = ({ search, addToCart, addToWishlist , wishlistItems }) => {
  const categories = ["All", "Men", "Women", "Kids", "New Arrival", "On-Sale"];
  const [active, setActive] = useState("All");
  const renderCategories = categories.map((item) => {
    return (
      <button
        key={item}
        onClick={() => setActive(item)}
        className={` px-8 py-2 rounded-full cursor-pointer text-lg ${active == item ? "bg-blue-600 text-white " : "bg-zinc-100  text-zinc-800"}`}
      >
        {item}
      </button>
    );
  });

  const filteredProducts =
    active === "All"
      ? products
      : active == "New Arrival"
        ? products.filter((item) => item.NewArrival)
        : active == "On-Sale"
          ? products.filter((item) => item.onSale)
          : products.filter((item) => item.category === active);
  const matchedProducts = filteredProducts.filter((product) => {
    return product.name.toLowerCase().includes(search.toLowerCase());
  });

  const renderProducts = matchedProducts.map((clothes) => {
    return (
      <div
        key={clothes.id}
        className="bg-zinc-100 rounded-lg mt-12 p-5 border-1 border-zinc-300 rounded-lg"
      >
        <div>
          <div className="flex justify-between">
            <button className={` text-3xl ${wishlistItems.find(item=>item.id==clothes.id)? 'bg-red-600' : 'text-zinc-300'}`} 
            onClick={()=>addToWishlist(clothes)}>
              
              <GoHeartFill />
            </button>
            {(clothes.onSale || clothes.NewArrival) && (
              <span
                className={`px-3 py-1 text-white ${clothes.onSale ? "bg-red-600" : "bg-green-600"}`}
              >
                {clothes.onSale ? "Sale" : "New"}
              </span>
            )}
          </div>
          <div className="w-full h-[40vh]">
            <img src={clothes.image} className="object-contain"></img>
          </div>

          <div className="text-center">
            <h3 className="text-[1.4rem] font-semibold">{clothes.name}</h3>
            <div className="flex gap-2 justify-center">
              {clothes.onSale && (
                <span className="text-zinc-500 line-through font-semibold text-lg">
                  ${clothes.oldPrice.toFixed(2)}
                </span>
              )}
              <span className="text-red-600 font-semibold text-lg">
                ${clothes.price.toFixed(2)}
              </span>
            </div>
            <button className="bg-blue-600 text-white text-lg py-3 w-full rounded-lg py-3 cursor-pointer active:bg-blue-700"
            onClick={()=>addToCart(clothes)} >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    );
  });
  return (
    <section
      id="product-section"
      className="max-w-[1400px] mx-auto px-10 py-10"
    >
      {/* Tabs */}

      <div className="flex gap-3 items-center justify-center mt-8">
        {renderCategories}
      </div>
      <div className="grid grid-cols-4 gap-9 ">
        {matchedProducts.length == 0 ? <p className="text-center col-span-4 mt-4">No Product Found</p> : renderProducts}
      </div>
    </section>
  );
};

export default Products;
