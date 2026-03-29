import React from 'react'
import Navbar from './Navbar'
import LeftContent from './LeftContent'
import RightContent from './RightContent'


const Section1 = (props) => {
  
  return (
  <div className="flex flex-col h-screen w-full">
  <Navbar />

  <div className="flex flex-1">
    <LeftContent />
    <RightContent users={props.users} />
  </div>
 
</div>
    
  )
}

export default Section1