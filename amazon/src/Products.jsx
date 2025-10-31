import React from 'react'
import "./App.css"
function Products({data}) {
  return (
      <div className='block' >
        <img src={data.image} alt="" />
        <h2>{data.title}</h2>
        <p>{data.price}</p>
        <h3>{data.date}</h3>
        <button>{data.btn}Buy</button>
      </div>
  )
}

export default Products