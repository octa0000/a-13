import React from 'react'
import Products from '../Products'

function Service() {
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
            title: "Яхта Selene 49",
            price: 88000000,
            date: 2025,
            image: "https://00.img.avito.st/image/1/1.gpgSgLa4LnEkKex0Gor0mD8hLHesIax5ZCQsc6IpJnuk.EK0o-znEp0RCN4a2JMemHWbNRvd-jPwRcVZKup6Q0fs?cqp=2.TSzMy-m0u9ojo94xoNTr4TIkcUBjMu1L_y5Z6Lr-VHA-3xfoRpsvf1jN4IBF36LEO13sxOCjYv9KRoXzpmAFvKTQ",
            id: 4,
            btn: ""
        }
    ]
    
    
    return (
         <div className='result'>
            
             {
    producs.map((item) => (
      <Products key={item.id} data={item} />
    ))
  }
            
         </div>
        
)
}

export default Service
