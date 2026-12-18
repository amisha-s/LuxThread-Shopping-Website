import React from 'react'
import Navbar from './Navbar'
import Banner from './Banner'
import Products from './Products.jsx'

const Home = () => {
  const handleScroll=()=>{
    const section=document.getElementById('product-section');
    section.scrollIntoView({behavior:'smooth'});
  }
  return (
    <div>
      <Navbar handleScroll={handleScroll}></Navbar>
      <Banner/>
      <Products/>
    </div>
  )
}

export default Home
