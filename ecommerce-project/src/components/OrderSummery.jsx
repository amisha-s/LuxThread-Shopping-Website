import React from 'react'

const OrderSummery = ({cartItems,subTotal,shippingFee, totalOrder , totalItems, setOrderTotal , setOrderPlaced , setCartItems}) => {
  const handlePlaceOrder=()=>{
    setOrderPlaced(true);
    setCartItems([]);
    setOrderTotal(false)

  }
  return (
  <section className="fixed inset-0 z-100 flex items-center justify-center bg-black/95">
  <div className="w-[600px] rounded-lg bg-zinc-100 p-8 text-zinc-800">
    <h2 className="mb-5 text-center text-3xl font-bold">Order Summary</h2>

    {cartItems.map((item) => (
      <div key={item.id} className="flex justify-between">
        <span>{item.name} (x{item.quantity})</span>
        <span>${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    ))}

    <div className="mt-4 flex w-full justify-between">
      <span>Subtotal</span>
      <span>${subTotal}</span>
    </div>
    <div className="mt-4 flex w-full justify-between">
      <span>Shipping & Handling</span>
      <span>${shippingFee}</span>
    </div>
    <div className="mt-4 flex w-full justify-between text-blue-600 font-bold border-t-1 border-zinc-300">
      <span className='text-xl'>Total Order</span>
      <span className='text-xl'>${totalOrder}</span>
    </div>
    <div className='flex gap-5 mt-5'>
        <button className="bg-zinc-800 flex-1 py-3 active:bg-zinc-900 text-white rounded-lg" onClick={()=>setOrderTotal(false)}>Close</button>
        <button className="bg-blue-800 flex-1 py-3 active:bg-zinc-900 text-white rounded-lg"   onClick={handlePlaceOrder}>Place Order</button>
    </div>
  </div>
</section>
  )
}

export default OrderSummery
