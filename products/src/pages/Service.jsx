import React, { useState, useEffect } from 'react'
import axios from "axios"
import { Si1001Tracklists } from "react-icons/si";

const API = "https://dummyjson.com/quotes"

function Service() {
    const [box, setBox] = useState([])

    async function getQuotes() {
        try {
            const res = await axios.get(API)

            console.log(res);
            setBox(res.data.quotes)


        } catch (error) {

            console.log(error);


        }
    }

    useEffect(() => {
        getQuotes()
    }, [])



    return (
        <div>
            {
                box.map((item) => (
                    <div key={item.id}>
                        <h3>{item.quote}</h3>
                        <h4>{item.author}</h4>
                         <Si1001Tracklists className='ap' />
                    </div>
                ))
            }
        </div>
    )
}

export default Service