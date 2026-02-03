import React, { useEffect,useState } from 'react'
import Layout from '../../Components/Layout/Layout'
import { useParams } from 'react-router-dom'
import axios from 'axios';
import ProductCard from '../../Components/Products/ProductCard';
import { productUrl } from '../../Api/endPoints';
import Loder from '../../Components/Loder/Loder';
function ProductDetail() {
    const {productId}=useParams();
    const [product,setProduct]=useState({});
    const [isloading,setisLoading]=useState(false);
    useEffect(() => {
        setisLoading(true);
        axios.get(`${productUrl}/products/${productId}`).then((res)=>{
            setProduct(res.data);
            setisLoading(false);
            console.log(res);
        }).catch((error)=>{
            console.log("error",error);
            setisLoading(false);
        })
    }, []);
  return (
    <Layout>
        {isloading ? <Loder /> : <ProductCard product={product}
        flex={true}
        renderDescription={true}
        renderadd={true}
        />}
    </Layout>
    
  )
}

export default ProductDetail