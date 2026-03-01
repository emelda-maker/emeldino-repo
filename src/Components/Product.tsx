import React from 'react'

function Product({item}) {
  return ( 
   <main className=' p-2 min-w-40 rounded-4xl max-w-60 m-3 shadow-2xl border'>
    <div className='h-40 bg-black overflow-hidden rounded-4xl'>
      <img src={item.image} alt="" />
    </div>
    <h2 className='font-bold text-xl p-2'>{item.name}</h2>
    <p className='p-2'>
      {item.description}
    </p>
    <div className='flex justify-between items-center p-2'>
      <p className='p-1 px-2 bg-black/20 rounded-full '>${item.price}</p>
      <button className='bg-black px-2 py-1 text-white rounded-full font-bold'>Buy Now</button>
    </div>
   </main>
  )
}

export default Product