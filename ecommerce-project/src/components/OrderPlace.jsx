import React from 'react'

const OrderPlace = ({setOrderPlaced}) => {
  return (
     <section className="fixed inset-0 z-100 flex items-center justify-center bg-black/95">
      <div className="w-[600px] rounded-lg bg-zinc-100 p-8 text-zinc-800">
    <h2 className='text-3xl text-green-600 font-bold'>Order Placed</h2>
    <p className='text-zinc-800'>Thanks for your Purchase</p>
    <button className='px-6 py-3 text-white bg-blue-600 active:bg-blue-700' onClick={()=>setOrderPlaced(false)}>Close</button>
      </div>
   </section>
  )
}

export default OrderPlace
