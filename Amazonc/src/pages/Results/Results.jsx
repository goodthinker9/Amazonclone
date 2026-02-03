import React,{useEffect, useState} from 'react'
import Layout from '../../Components/Layout/Layout'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import classes from "./Results.module.css";
import { productUrl } from '../../Api/endPoints'
import ProductCard from '../../Components/Products/ProductCard'
import Loder from '../../Components/Loder/Loder'
function Results() {
  const [results, setResults] = useState([]);
 const {categoryName} = useParams(); 
  const [isLoading, setIsLoading] = useState(false);
 useEffect(()=>{
     setIsLoading(true);
     axios.get (`${productUrl}/products/category/${categoryName}`)
  .then((res)=>{
    console.log(res.data)
    setResults(res.data)
    setIsLoading(false);
  })
  .catch((err)=>{
    console.log(err)
  })
 },[])

  return (
    <Layout>
     <section>
      <h1 style={{padding:"30px"}}>Results</h1>
      <p style={{padding:"30px"}}>Category/{categoryName}</p>
      <hr />
      {isLoading ? <Loder /> : (
              <div className={classes.products_container}>
        {
          results?.map((product)=>(
            <ProductCard product={product} key={product.id}
            renderDescription={false}
            renderadd={true}/>
          ))
        }

      </div>
      )}

     </section>
    </Layout>

  )
}

export default Results