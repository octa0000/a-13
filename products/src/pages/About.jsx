import React, {useState, useEffect} from 'react'
import axios from "axios"

const API = "https://dummyjson.com/recipes"

function About() {
  const [list, setList] = useState([])

  async function getProduct() {
    try {
      const res = await axios.get(API)

console.log(res);
setList(res.data.recipes)


    } catch (error) {

      console.log(error);
      
      
    }
  }

  useEffect(() => {
    getProduct()
  } , [])



  return (
    <div className='box'>
      {
       list.map((item) => (
        <div className='box' key={item.id}>
          <h3>{item.name}</h3>
          <h4></h4>
          <img src={item.image} alt="" />
        </div>
       ))
      }
    </div>
  )
}

export default About