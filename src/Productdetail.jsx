import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Productdetail = () => {

const [product, setProduct] = useState({})
    const { id } = useParams()
    useEffect(() => {
        showdata()

    }, [id])

     const showdata = async () => {
         
        const result = await axios(`https://dummyjson.com/products/${id}`)
        setProduct(result.data)
    }
{product.title}
  return (
    <div>
        <div key={product.id} className="border rounded shadow-md p-3 w-70">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-full h-60 rounded hover:bg-red-300 transition-transform hover:scale-105"
                      />
                      <h3 className="text-lg font-medium mt-4">{product.title}</h3>
                      <p className="text-gray-600">${product.price}</p>
                      <p className="text-gray-600">{product.category}</p>
                     
                    
            </div>
    </div>
  )
}

export default Productdetail