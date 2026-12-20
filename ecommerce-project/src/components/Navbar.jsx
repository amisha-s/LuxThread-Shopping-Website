import React from 'react'
import Logo from "../assets/logo.png"
import { IoSearch } from "react-icons/io5";
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";

const Navbar = ({handleScroll , setSearch , scroll,handleShowCart , handleShowWishlist , cartItems,totalItems , wislistItems}) => {
  return (
   <header className={`bg-white fixed top-0 left-0 right-0 z-30 ${scroll ? 'shadow-lg' : '' }`}>
    <nav className='max-w-[1400px] mx-auto px-10 h-[14vh] flex items-center justify-between'>
        <a href='#' className='w-15 h-15 bg-zinc-100 flex rounded-full p-2'>
            <img src={Logo} alt='logo' className='w-full h-full object-contain'></img>
        </a>
        <div className='flex gap-x-5'>
            <div className='rounded-full p-1 border-2 border-blue-600 flex'>
                <input type="text" name="search" id="search" placeholder='Search....' autoComplete='off'
                className=' h-[5vh] pl-4 focus:outline-none' onFocus={handleScroll} onChange={(e)=>setSearch(e.target.value)}/>
                <button className='flex justify-center items-center w-10 h-10 rounded-full  bg-blue-600  text-white texl-xl'>
                    <IoSearch/>
                </button>

            </div>
            <button className='text-[1.7rem] text-zinc-800 cursor-pointer relative ' onClick={handleShowWishlist}>
                <GoHeartFill/>
                <span className=' flex justify-center items-center bg-red-600 rounded-full text-white w-5 h-5 text-[14px] absolute top-6 right-3 border-2 border-white'>{wislistItems.length}</span>
            </button>
            <button className='text-[1.7rem] text-zinc-800 cursor-pointer relative' onClick={handleShowCart} >
                <HiShoppingBag />
                 <span className=' flex justify-center items-center bg-red-600 rounded-full text-white w-5 h-5 text-[14px] absolute top-6 right-4 border-2 border-white'>{totalItems}</span>
            </button>
        </div>
    </nav>
   </header>
  )
}

export default Navbar
