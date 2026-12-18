import React from 'react'
import Sweater from "../assets/sweater.png"
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";

const Cart = ({cart, handleShowCart , cartItems}) => {
  return (
    <div className={`flex flex-col justify-between gap-5 bg-zinc-100 fixed top-0 right-0 bottom-0 z-40 left-auto border-l border-zinc-300 w-[400px] py-7 ${cart ? 'fixed': 'hidden'}`} >
      <div className='px-10'>
        <h3 className='text-3xl font-bold text-zinc-800 text-center'>Your Cart</h3>
      </div>

      <div className='flex-1 flex flex-col gap-2 overflow-y-auto scroll'>
      { cartItems.map((item,index)=>{
        return(
           <div className={ `flex items-center  px-5 py-1 border-y-1 border-zinc-300 ${index % 2 ==0 ? 'bg-blue-100':'bg-white'}`}>
          <div className=' flex items-center  gap-3 w-20 h-20 '>
            <img src={item.image} className='w-full h-full object-contain'></img>
          </div>
          <div className='flex-1'>
            <div className='flex justify-between'>
              <h4 className='font-semibold text-zinc-800 text-lg'>{item.name}</h4>
              <button className='w-8 h-8 bg-red-600 rounded-full text-white flex justify-center items-center mr-[27px]'>
                <FaTrash/>
              </button>
            </div>
          
              <div className="flex gap-2 justify-between">
              {item.onSale && (
                <span className="text-zinc-500 line-through font-semibold text-lg">
                  ${item.oldPrice.toFixed(2)}
                </span>
              )}
              <span className="text-red-600 font-semibold text-lg">
                ${item.price.toFixed(2)}
              </span>
            

              <div className='flex gap-2 py-2'>
                <button className='w-6 h-6 bg-blue-600 rounded-full text-white flex justify-center items-center text-[14px] cursor-pointer active:bg-blue-700'>
                <FaMinus/>
                </button>
                <span>1</span>
                <button className='w-6 h-6 bg-blue-600 rounded-full text-white flex justify-center items-center text-[14px] cursor-pointer active:bg-blue-700'>
                <FaPlus/>
                </button>
              </div>
            </div>
          </div>
        </div>
        )
       })}
      </div>

      <div className='px-10 border-y border-zinc-300 pt-2'>
        <div className='flex justify-between '>
          <span className='text-zinc-800'>SubTotal</span>
          <span className='text-zinc-800'>$0.00</span>
        </div>
        <div className='flex justify-between py-2'>
          <span className='text-zinc-800 '>Shipping & Handling</span>
          <span className='text-zinc-800'>$0.00</span>
        </div>
        <div className='flex justify-between py-2 border-t border-zinc-300'>
          <span className='text-lg text-blue-600 font-bold '>Order Total</span>
          <span className='text-lg text-blue-600 font-bold'>$0.00</span>
        </div>
      </div>

      <div className='flex gap-2 px-10'>
        <button className='bg-blue-600 text-white flex-1 h-[7vh]'onClick={handleShowCart}>Close</button>
        <button className='bg-blue-600 text-white flex-1 h-[7vh]'>Checkout</button>
      </div>
    </div>
  )
}

export default Cart
