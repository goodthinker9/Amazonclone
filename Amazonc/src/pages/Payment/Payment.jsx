import React,{useContext,useState} from 'react'
import Layout from '../../Components/Layout/Layout'
import classes from './Payment.module.css'
import { DataContext } from '../../Components/DataProvider/DataProvider'
import ProductCard from '../../Components/Products/ProductCard'
import {useStripe, useElements,CardElement} from '@stripe/react-stripe-js';
import CurrencyFormat from '../../Components/CurrencyFormat/CurrencyFormat'
import { axiosInstance} from "../../Api/axios"


function Payment() {
const[{user,basket,flex}]=useContext(DataContext)
 const totalItem=basket?.reduce((amount,item)=>amount+item.amount,0);
const [cardError,setCardError]=useState(null)

 const stripe=useStripe();
 const elements=useElements()

 const handleChange=(e)=>{
  e?.error?.message? setCardError(e.error.message):setCardError("")
 }
  const total=basket?.reduce((amount,item)=>amount+(item.price * item.amount),0);

const handlePayment=async(e)=>{
e.preventDefault()

try{

const response=await axiosInstance({
  method:"POST",
  url:`/payments/create?total=${total *100}`
})

console.log(response.data)
const clientSecret=response.data?.clientSecret;

const confirmation = await stripe.confirmCardPayment(
  clientSecret,
  {
    payment_method: {
      card: elements.getElement(CardElement),
    },
  }
);
console.log(confirmation)
}catch(error){
  console.error("Payment error:", error);
}
}

  return (
    <Layout>
          <div className={classes.payment__header}>checkout {totalItem} items</div>
          <section className={classes.payment}>
            <div className={classes.flex}>
              <h3>Delivery address</h3>
              <div>
                <div>{user?.email}</div>

                <div>1234 react</div>
                <div>chicago</div>
              </div>
            </div>
            <hr />

            <div className={classes.flex}>
              <h3>Review item and delivery</h3>
                <div className={classes.kalid}>
                  {
                    basket?.map((item) => (
                     <ProductCard
                         key={item.id}
                         product={item}
                         flex={flex}
                />
                   ))

                  }
                </div>
            </div>
            <hr />

            <div className={classes.flex}>
              <h3>payment method</h3>
              <div className={classes.payment__card__container}>
                <div className={classes.payment__details}>
                  <form onSubmit={handlePayment}>
                   {cardError && <small style={{ color: "red" }}>{cardError}</small>}
                   <CardElement onChange={handleChange} />
                 
                </form>

                </div>
              </div>
            </div>
            <div className={classes.payment__price}>
              <div>
                <span style={{display:"flex", gap:"10px"}}>
                 <p>total item |</p> <CurrencyFormat amount={total}/>
                </span>
              </div>
              <button type='submit'>
                Pay Now
              </button>
            </div>
          </section>
    </Layout>
  
  )
}

export default Payment