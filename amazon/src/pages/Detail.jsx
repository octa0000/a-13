import React from 'react'
import { useParams } from 'react-router-dom'
import { array } from '../data/list'
function Detail() {
    const {id} = useParams()

    const findUser = array.find((x) => x.id == id)

    console.log(findUser);
    
  return (
    <div>
      Detail
      <img src={findUser.image} alt="" />
      <h1>{findUser.name}</h1>
      <h2>{findUser.age}</h2>

    </div>
  )
}

export default Detail
