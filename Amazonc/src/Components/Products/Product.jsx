import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from './ProductCard'
import classes from './Product.module.css'
import Loder from '../Loder/Loder'
function Product() {
  const [Products, setProducts] = useState([])
const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    axios.get('https://fakestoreapi.com/products')
      .then((res) => {
        setProducts(res.data)
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])

  return (
    <>
    {isLoading ? <Loder /> : (
           <section className={classes.products_container}>
      {
        Products.map((singleProduct) => (
          <ProductCard product={singleProduct} key={singleProduct.id}
          renderadd={true} />
        ))
      }
    </section>
    )}
   
    </>

  )
}

export default Product
