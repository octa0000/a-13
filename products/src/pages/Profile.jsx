import React, { useState, useEffect } from 'react'
import axios from "axios"


const API = "https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Ordinary_Drink"

function Profile() {
    const [box, setBox] = useState([])

    async function getQuotes() {
        try {
            const res = await axios.get(API)

            console.log(res);
            setBox(res.data.drinks)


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
                        <h3>{item.strDrink}</h3>
                        <p>{item.konfig}</p>
                        
                         
                    </div>
                ))
            }
        </div>
    )
}

export default Profile