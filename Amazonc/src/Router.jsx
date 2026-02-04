import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing/Landing'
import SignIn from './pages/Auth/Signup'
import Payment from './pages/Payment/Payment'
import Signup from './pages/Auth/Signup'
import Orders from './pages/Orders/Order'
import Results from './pages/Results/Results'
import Cart from './pages/Cart/Cart'
import ProductDetail from './pages/ProductDetail/ProductDetail'

function Routing() {
  return (
    <Routes>
      <Route path='/' element={<Landing />} />
      <Route path='/auth' element={<SignIn />} />
      <Route path='/payments' element={<Payment />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/orders' element={<Orders />} />
      <Route path='/category/:categoryName' element={<Results />} />
       <Route path='/products/:productId' element={<ProductDetail />} />
      <Route path='/cart' element={<Cart />} />
    </Routes>
  )
}

export default Routing
