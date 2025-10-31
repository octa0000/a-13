import { useState } from "react"


function Service() {
    const [product, setProduct] = useState([
        {
            image: "https://avatars.mds.yandex.net/i?id=34291c6219af5d5a06c773f69c8d40712ebd80b2-12928271-images-thumbs&n=13",
            title: "Iphone 17 pro max",
            price: 1500,
            color: "orange",
            id:1,
            brand: "Apple",
            btn: ""
        },
        {
            image: "https://avatars.mds.yandex.net/i?id=3197c883480c0420ee13bc9a76fe67ec8e94a070-5216291-images-thumbs&n=13",
            title: "Sumsung S25",
            price: 900,
            color: "Black",
            id:2,
            brand: "Sumsung"
        },
        {   
            image: "https://avatars.mds.yandex.net/i?id=57126f9dcf6adfc6d47450662b464f8b1747b9f8-5100139-images-thumbs&n=13",
            title: "Nokia 1500",
            price: 15,
            color: "gray",
            id:3,
            brand: "Nokai"
        }
        
    ])
    const[image,setImage] = useState("")
    const[title,setTilte] = useState("")
    const[price,setPrice] = useState(0)
    const[color,setColor] = useState("")
    const[brand,setBrand] = useState("")
    function addProduct() {
     let newProduct = {id: product.length +1, image: image, title: title, price: price, color: color, brand: brand}
     setProduct([...product,newProduct])  
     setTilte("")
     setBrand("")  
     setColor("")
     setPrice("")
    }
    
    

  return (      
          <div className="container">
              <input type="url" placeholder="url" value={image} onChange={(e) => setImage(e.target.value)}/> 
              <input type="text" placeholder="title" value={title} onChange={(e) => setTilte(e.target.value)}/> 
              <input type="number" placeholder="price" value={price} onChange={(e)=> setPrice(e.target.value)}/>
              <input type="text" placeholder="title" value={color} onChange={(e)=> setColor(e.target.value)} />
              <input type="text" placeholder="title" value={brand} onChange={(e)=> setBrand(e.target.value)} /> 
              <button onClick={addProduct}>Add</button>
              <div className="box">
              {
                  product.map((item) => (
       <div className="block" key={item.id}>
        <img src={item.image} alt="" />
        <h3>{item.title} </h3 >
        <p>{item.price} </p>
        <p>{item.color}</p>
        <p>{item.brand}</p>
        <button>{item.btn} Buy </button>
        </div>
     ))
    }
    </div>

         
          </div>  
   
  )
}

export default Service
