import React from 'react'
import Sweater from "../assets/sweater.png"
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";

const Wishlist = ({wishlist,handleShowWishlist , wishlistItems , addToCart , clearWishlist}) => {
  return (
      <div className={`flex flex-col justify-between gap-5 bg-zinc-100 fixed top-0 right-0 bottom-0 z-40 left-auto border-l border-zinc-300 w-[400px] py-7 ${wishlist ? 'fixed':'hidden'}`} >
          <div className='px-10'>
            <h3 className='text-3xl font-bold text-zinc-800 text-center'>Your Wishlist</h3>
          </div>
    
          <div className='flex-1'>
            {wishlistItems.map((items,index)=>{
                return(
                    <div className={ `flex items-center px-5 py-1 border-y-1 border-zinc-300 ${index % 2==0 ? 'bg-blue-100' : 'bg-white'}`}>
              <div className=' flex items-center  gap-3 w-20 h-20 '>
                <img src={items.image} className='w-full h-full object-contain'></img>
              </div>
              <div className='flex-1'>
                <div>
                       <div className='flex justify-between'>
                  <h4 className='font-semibold text-zinc-800 text-lg flex justify-center'>{items.name}</h4>
                  <span>{items.addDate}</span>
                  
                </div>
                <div className='flex justify-between'>
                  <span>{items.price}</span>
                  <button className='bg-blue-600 text-white text-sm px-5 py-2 rounded-full' onClick={()=>addToCart(items)}>Add to Cart</button>
                  
                 
                </div>
                </div>

             
              </div>
            </div>
                )
            })}
          </div>
    
        
    
          <div className='flex gap-2 px-10'>
            <button className='bg-blue-600 text-white flex-1 h-[7vh] ' onClick={handleShowWishlist }>Close</button>
            <button className='bg-blue-600 text-white flex-1 h-[7vh]' onClick={clearWishlist}>Clear All</button>
          </div>
        </div>  
  )
}

export default Wishlist
