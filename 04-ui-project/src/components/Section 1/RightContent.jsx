import React from 'react'

import Rightcard from './Rightcard';



const RightContent = (props) => {
  return (
    <div id="right" className='flex flex-row overflow-x-auto gap-x-10'>
    {props.users.map(function(elem,idx){
      return <Rightcard img={elem.img} intro={elem.intro} tag={elem.tag} key={idx} id={idx+1} />
    })}
  
    </div>
  )
}

export default RightContent