import React from 'react'
import { Link } from 'react-router-dom'
import { array } from '../data/list'
function Home() {

    return (
<div className='result'>
    {
        array.map((user) => (
            <div className='user' key={user.id}>
                <Link to={`/detail/${user.id}`}>
             <img src={user.image} alt="" />
                </Link>
             <p>{user.name}</p>


            </div>
        ))
    }
</div>
)

}

export default Home
