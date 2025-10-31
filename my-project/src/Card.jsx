import React from 'react'
import "./App.css"
function Card({data}) {
  return (
      <div className='block' >
        <img src={data.image} alt="" />
        <h2>{data.title}</h2>
        <p>{data.price}</p>
        <h3>{data.date}</h3>
      </div>
  )
}

export default Card
