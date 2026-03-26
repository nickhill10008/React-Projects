import React from 'react'
import { Bookmark } from 'lucide-react';

const Card = (props) => {
  return (
    <div>
         <div className="card">
        <div className="top">
          <div className="logo">
          <img src={props.logo} alt="" srcset="" />
          <button>Save <Bookmark size={18}/></button>
        </div>
        </div> 
      <div className="center">
        <div className="job-title"><h2>{props.company}</h2> <span>{props.posted}</span></div>
          

          <h3>{props.jobTitle}</h3> 
          <div className="job-tags">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          
            </div>
            
      </div>
       <hr />
      <div className="bottom">
           
            <div className="location">
                 <h3>{props.payout}</h3>
            <h5>{props.location}</h5>

            </div>
            <div className="btn">
              <button>Apply Now</button>

            </div>
            
          </div>
      </div>
    </div>
  )
}

export default Card