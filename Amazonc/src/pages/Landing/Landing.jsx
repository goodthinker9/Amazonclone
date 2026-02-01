import React from 'react'
import LayOut from '../../Components/Layout/Layout'
import Carousel from '../../Components/Carousel/CarouselEffect'
import Catagory from '../../Components/Catagory/catagory'
import Product from '../../Components/Products/Product'
function Landing() {
  return (
    <LayOut>
       <Carousel/>
       <Catagory/>
       <Product/>
    </LayOut>
  )
}

export default Landing