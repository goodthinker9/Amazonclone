import React,{useContext} from 'react'
import Layout from '../../Components/Layout/Layout'
import { DataContext } from '../../Components/DataProvider/DataProvider';
import ProductCard from '../../Components/Products/ProductCard';
import CurrencyFormat from '../../Components/CurrencyFormat/CurrencyFormat';
import { Link } from 'react-router-dom';
import classes from "./Cart.module.css";
function Cart() {
  const [{basket,user},dispatch]=useContext(DataContext);
  const total=basket?.reduce((amount,item)=>amount+(item.price * item.amount),0);
  return (
    <Layout>
       <section className={classes.container}>
        <div className={classes.cart_container}>
          <h2>hello</h2>
            <h3>your shopping basket</h3>
            <hr />
            {
              basket?.length===0 ?(<p>Opps ! no item in your cart</p>):(
                basket?.map((item,i)=>{
                  
                  return <ProductCard 
                  key={i}
                  product={item}
                  renderDescription={true} 
                  renderadd={false}
                  flex={true} />
                    
  
})
              )
            }
        </div>
        {basket?.length !== 0 && (
          <div className={classes.subtotal}>
            <div>
              <p>Subtotal ({basket?.length} items): </p>
               <CurrencyFormat amount={total} />
            </div>
               <span>
                <input type="checkbox" />
                <small>this order contains a gift</small>
               </span>
               <Link to="/payments">continue to checkout</Link>
          </div>
        )}
       </section>
    </Layout>
    
  )
}

export default Cart