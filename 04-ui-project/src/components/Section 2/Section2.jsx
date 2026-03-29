
import React from 'react'
import Navbar from '../Section 1/Navbar'
import Left from './Left'
import Right from './right'





const Section2 = () => {
  return (
     <div className="flex flex-col h-screen w-full">
      <Navbar />
      <div className='flex flex-1'>
        <Left />
        <Right />
      </div>
    </div>
  )
}

export default Section2