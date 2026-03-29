import React from 'react'
import { MoveUpRight } from 'lucide-react';


const LeftContent = () => {
  return (
    <div className="div flex flex-col justify-between">
      <div className='flex flex-col m-7  gap-y-1.5 '>
        <h2 className='font-Cabin text-5xl font-black'>Prospective </h2>
        <h2 className='font-Cabin text-5xl font-black bg-gray-300 w-fit rounded-3xl'>Customer</h2>
        <h2 className='font-Cabin text-5xl font-black mb-5'>Segementation</h2>
        <p className='font-Cabin text-gray-500 text-xl w-3xs tracking-wider'>Depending on customer satisfaction and access to banking products,potential target audience can be divided into three groups</p>
       </div>
     <div className='mb-10 ml-10'><MoveUpRight size={70}/></div>
    </div>
    
  )
}

export default LeftContent