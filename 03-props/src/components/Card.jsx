import React from 'react'

const Card = (props) => {
    console.log(props);
  return (
    <div>
      <div className="card">
        <img src={props.img}></img>
        <h2>{props.user}</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
        <button>View Profile</button>
      </div>
    </div>
  )
}

export default Card

