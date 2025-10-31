import React from 'react'
import Box from './Box'

function Service() {
    let list = ["Alma", "Juzum", "Banan", "Almurut"]
    
    let user = [
        {
            name: "Aizada",
            age: "22",
            id:1
        },
        {
            name: "Elvira",
            age: "16",
            id:2
        },
        {
            name: "Sanjarbek",
            age: "18",
            id:3
        }
    ]

    let content = [
        {
            title: "Samuray bez mecha",
            price: 350,
            date: 2003,
            image: "https://avatars.mds.yandex.net/i?id=3c54d081aec257eaff57edd464370a520b01f86d-8495831-images-thumbs&n=13",
            id: 1
        },
        {
            title: "Kel Kel",
            price: 1200,
            date: 1966,
            image: "",
            id: 2
        },
        {
            title: "AEM",
            price: 300,
            date: 2010,
            image: "",
            id: 3
        },
       
    ]
  return (
    <div>
      Service
      {
        list.map((item, index) => (
          <div key={index}>{item}
        </div>
      ))
    }
    {
      user.map((item, index) => (
        <div key={index}>
              {item.name}<br/>
            {item.age} {item.id}
        </div>
      ))
    }

  {
    content.map((item) => (
      <Box key={item.id} data={item} />
    ))
  }
    
    </div>
  )
}

export default Service

