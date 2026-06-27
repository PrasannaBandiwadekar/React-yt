import React from 'react'
import Bookmark from 'lucide-react/dist/esm/icons/bookmark'

const Card = (props) => {
    console.log(props.companyName);
  return (
    <div>
      <div className="card">
        <div className="top">
          <img src={props.brandLogo} alt={props.companyName} />
          <button>Save <Bookmark size={12}/></button>
        </div>
        <div className="center">
          <h3>{props.company}  <span>{props.datePosted}</span></h3>
          <h2>{props.post}</h2>
          <div className="tags">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
        <div className="bottom">
          <div>
          <h3>{props.pay}</h3>
          <p>{props.location}</p>
          <button>Apply Now</button>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Card
