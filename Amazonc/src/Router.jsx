import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing/Landing'
import Auth from './pages/Auth/Auth'
import Payment from './pages/Payment/Payment'
import Orders from './pages/Orders/Order'
import Results from './pages/Results/Results'
import Cart from './pages/Cart/Cart'
import ProductDetail from './pages/ProductDetail/ProductDetail'
import {Elements} from '@stripe/react-stripe-js';
import {loadStripe} from '@stripe/stripe-js';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'

const stripePromise = loadStripe('pk_test_51SxKfaQy2FK82628GM7ieT6BcgRKOj7U3STusyTtKfjIGiKEi2rrOa7MHMjqntgkM4SX72Gwbn5LOp5bwFxpJoQI001sVqpD1D');
function Routing() {

  return (
    <Routes>
      <Route path='/' element={<Landing />} />
      <Route path='/auth' element={<Auth />} />
      <Route path='/payments' element={
           <ProtectedRoute msg="you must login in to pay" redirect="/payments">
              <Elements stripe={stripePromise}>
              <Payment />
              </Elements>
           </ProtectedRoute>

         } />


      <Route path='/orders' element={
        
            <ProtectedRoute msg="you must login in to access your orders" redirect="//orders">
              <Elements stripe={stripePromise}>
              <Orders />
              </Elements>
           </ProtectedRoute>
        
        
        
        
        } />



      <Route path='/category/:categoryName' element={<Results />} />
      <Route path='/products/:productId' element={<ProductDetail />} />
      <Route path='/cart' element={<Cart />} />
    </Routes>
  )
}

export default Routing
