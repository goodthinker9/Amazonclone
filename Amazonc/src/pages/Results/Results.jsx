import React,{useEffect, useState} from 'react'
import Layout from '../../Components/Layout/Layout'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import classes from "./Results.module.css";
import { productUrl } from '../../Api/endPoints'
import ProductCard from '../../Components/Products/ProductCard'
function Results() {
  const [results, setResults] = useState([]);
 const {catagoryName} = useParams(); 
 useEffect(()=>{
     axios.get (`${productUrl}/products/category/${catagoryName}`)
  .then((res)=>{
    console.log(res.data)
    setResults(res.data)
  })
  .catch((err)=>{
    console.log(err)
  })
 },[])

  return (
    <Layout>
     <section>
      <h1 style={{padding:"30px"}}>Results</h1>
      <p style={{padding:"30px"}}>Catagory/{catagoryName}</p>
      <hr />
      <div className={classes.products_container}>
        {
          results?.map((product)=>(
            <ProductCard product={product} key={product.id}/>
          ))
        }

      </div>
     </section>
    </Layout>

  )
}

export default Results