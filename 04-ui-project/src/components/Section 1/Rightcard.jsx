import React from 'react'

import { MoveRight } from "lucide-react";

const Rightcard = (props) => {
  return (
    <div>
                <div className="screen1 h-120 w-70 rounded-4xl relative">
             <img src={props.img} className='h-120 w-70 object-cover rounded-4xl ' />
             <div className="absolute top-0 left-0 w-full h-full rounded-4xl">
                         <div className="absolute top-8 left-8 w-9 h-9 bg-white rounded-full font-bold flex justify-center items-center font-Cabin text-xl border-2 border-white">{props.id}</div>
             <p className='absolute top-70 left-7 text-white font-normal text-shadow-lg '>{props.intro}</p>
             <button class="absolute top-105 left-16 flex items-center gap-3 bg-blue-500 text-white px-6 py-2 rounded-full">
  {props.tag}
  <span><MoveRight size={25}/></span>
</button> </div>

            </div>
    </div>
  )
}

export default Rightcard