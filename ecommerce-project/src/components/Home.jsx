import React, { useState } from 'react'
import Navbar from './Navbar'
import Banner from './Banner'
import Products from './Products.jsx'

const Home = () => {
  const handleScroll=()=>{
    const section=document.getElementById('product-section');
    section.scrollIntoView({behavior:'smooth'});
  }
  const [search,setSearch]=useState('');
  return (
    <div>
      <Navbar handleScroll={handleScroll} setSearch={setSearch}></Navbar>
      <Banner/>
      <Products search={search} />
    </div>
  )
}

export default Home
