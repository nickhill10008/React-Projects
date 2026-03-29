import React from 'react'

const Left = () => {
  return (
    <div className=' flex flex-col bg-white w-4xl h-4xl m-10 gap-y-2'>
      <div className="div1"><h2 className='font-Cabin font-extrabold text-5xl p-3'>E-com Market is expected <br /> to exceed <span>$300</span> in 2027</h2>
</div>
    <div className="div2 flex flex-row gap-0 relative">
      <img src='flashlight-line.svg' className='h-10 w-10 mt-5'></img>
      <p className='font-Cabin font-extrabold text-2xl mr-10 pl-5 text-gray-700'>In India MSME contribution to eTailing Sales <br /> is expected to grow between 60-70% <br /> annually to reach USD50Bn by FY 2027</p>
</div>

<div className="boxes flex gap-5 mt-5">
  <div className="box1 bg-blue-600 h-80 w-80 rounded-4xl flex items-center justify-center">Box1</div>
  <div className="box2 bg-[#C7EB6F] w-80 h-80 flex items-center justify-center rounded-4xl">
  Box2
</div>
</div>



    </div>
  )
}

export default Left