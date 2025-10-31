import React from 'react'
import "./App.css"


function About({name, age, student, image}) {
  


  return (
    <div className='about'>
      My name is {name} I 'm {age} years old {student ? <div className='box'></div>  :
      <div className='content'></div>} <img src={image} />
    </div>
  )
}


export default About
