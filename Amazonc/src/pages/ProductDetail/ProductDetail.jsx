import React, { useEffect,useState } from 'react'
import Layout from '../../Components/Layout/Layout'
import { useParams } from 'react-router-dom'
import axios from 'axios';
import ProductCard from '../../Components/Products/ProductCard';
import { productUrl } from '../../Api/endPoints';
function ProductDetail() {
    const {productId}=useParams();
    const [product,setProduct]=useState({});
    useEffect(() => {
        axios.get(`${productUrl}/products/${productId}`).then((res)=>{
            setProduct(res.data);
            console.log(res);
        }).catch((error)=>{
            console.log("error",error);
        })
    }, []);
  return (
    <Layout>
        <ProductCard product={product}/>
    </Layout>
    
  )
}

export default ProductDetail