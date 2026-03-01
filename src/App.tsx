import React from 'react'
import Product from './Components/Product'

function App() {

  const items = [
  {
    id: 1,
    name: "Minimalist Sneakers",
    description:
      "Lightweight everyday sneakers designed for comfort and style. Perfect for casual wear.",
    price: 89,
    image: "https://picsum.photos/seed/shoes/400/300"
  },
  {
    id: 2,
    name: "Wireless Headphones",
    description:
      "Noise-cancelling over-ear headphones with deep bass and long battery life.",
    price: 149,
    image: "https://picsum.photos/seed/headphones/400/300"
  },
  {
    id: 3,
    name: "Classic Leather Watch",
    description:
      "Elegant analog watch with genuine leather strap and stainless steel case.",
    price: 120,
    image: "https://picsum.photos/seed/watch/400/300"
  },
  {
    id: 4,
    name: "Modern Backpack",
    description:
      "Spacious and durable backpack ideal for travel, school, or work.",
    price: 75,
    image: "https://picsum.photos/seed/backpack/400/300"
  },
  {
    id: 5,
    name: "Smart Fitness Band",
    description:
      "Track your daily activity, heart rate, and sleep with this sleek fitness band.",
    price: 59,
    image: "https://picsum.photos/seed/fitness/400/300"
  },
  {
    id: 6,
    name: "Portable Bluetooth Speaker",
    description:
      "Compact speaker with powerful sound and waterproof design.",
    price: 99,
    image: "https://picsum.photos/seed/speaker/400/300"
  }
];

  return (
    <div>
      <h1 className='font-bold'>Products</h1>
<div className='flex flex-wrap justify-around items-center'>
   {
        items.map(item =>{
          return(
            <Product key={item.id} item={item} />
          )
        })
      }
</div>
     
      
    </div>
  )
}

export default App