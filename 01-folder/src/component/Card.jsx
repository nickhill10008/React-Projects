import React from 'react'

const Card = (props) => {
  console.log(props)
  return (
     <div className="card">
      <div className="logo">
        <img src={props.img} alt="" srcset="" />
      </div>
        <h2>{props.user}</h2>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Soluta ea nesciunt natus animi debitis illo alias doloremque reiciendis officia incidunt.
        </p>
      </div>
  )
}

export default Card