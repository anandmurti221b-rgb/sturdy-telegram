"use client"
import { useEffect, useState } from "react"

export default function Home() {
  const[products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://localhost:7066/api/Products")
    .then(res => res.json())
    .then(data => setProducts(data))
  }, [])

  return (<>
  {products.map((product: any) => (
    <div key={product.id}>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
    </div>
  ))}
  </>)
}