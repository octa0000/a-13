import React from 'react'
import Card from './Card'
function Profile() {
   let producs =[
        {
            title: "Lada",
            price: 150000,
            date: 1973,
            image: "https://a.d-cd.net/-4XoJqJaF5JZ4d6DHFSBrPTL4jQ-960.jpg",
            id: 1
        },
        {
            title: "Dom",
            price: 1000000,
            date:  2010,
            image: "https://avatars.mds.yandex.net/i?id=f8be3130b0992c4b6d463f3826d0e6cb299370c7-5219471-images-thumbs&n=13",
            id: 2
        },
        {
            title: "Apple iPhone 17 Pro Max",
            price: 259990,
            date: 2025,
            image: "https://jinglestore.ru/thumb/2/AMAOMJw2rd78JHz68AVxew/750r750/d/iphone-17-pro-max-deep-blue.png",
            id: 3
        },
        {
            title: "galbrena",
            price: 15,
            date: 2025,
            image: "",
            id: 4
        }
    ]
    
    
    return (
         <div className='result'>
            
             {
    producs.map((item) => (
      <Card key={item.id} data={item} />
    ))
  }
            
         </div>
        
)
}

export default Profile
