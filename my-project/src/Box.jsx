import React from 'react'
import "./App.css"


function Box({data}) {
  return (
      <div className='block' >
        <img src={data.image} alt="" />
        <h2>{data.title}</h2>
      </div>

  )
}

export default Box
