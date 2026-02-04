import React,{useContext} from 'react'
import Layout from '../../Components/Layout/Layout'
import { DataContext } from '../../Components/DataProvider/DataProvider';
import ProductCard from '../../Components/Products/ProductCard';
import CurrencyFormat from '../../Components/CurrencyFormat/CurrencyFormat';
import { Link } from 'react-router-dom';
import classes from "./Cart.module.css";
import { Types } from '../../utility/action.type';
import { RiArrowDownSLine } from "react-icons/ri";
import { MdKeyboardArrowUp } from "react-icons/md";
function Cart() {
  const [{basket,user},dispatch]=useContext(DataContext);
  const total=basket?.reduce((amount,item)=>amount+(item.price * item.amount),0);

const increment=(item)=>{
  dispatch({
    type:Types.ADD_TO_BASKET,item,
  });
};

const decrement=(id)=>{
  dispatch({
    type:Types.REMOVE_FROM_BASKET,id,
  });
};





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
                  
                  return <section className={classes.cart_product} >

                  <ProductCard 
                  key={i}
                  product={item}
                  renderDescription={true} 
                  renderadd={false}
                  flex={true} />
                    

                  <div className={classes.quantity_control}>
                    <button className={classes.quantity_button} onClick={()=>increment(item)}><MdKeyboardArrowUp size={20}/></button>
                    <span>{item.amount}</span>
                    <button className={classes.quantity_button} onClick={()=>decrement(item.id)}><RiArrowDownSLine size={20} /></button>
                  </div>
  </section>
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