import React, { useContext, useEffect, useState } from 'react'
import Layout from '../../Components/Layout/Layout'
import { db } from '../../utility/firebase'
import { DataContext } from '../../Components/DataProvider/DataProvider'
import classes from './Order.module.css'
import ProductCard from '../../Components/Products/ProductCard'

function Order() {
  const [{ user }, dispatch] = useContext(DataContext)
  const [orders, setOrders] = useState([])

  useEffect(() => {
    if (!user) {
      setOrders([])
      return
    }

    const unsubscribe = db
      .collection("user")
      .doc(user.uid)
      .collection("orders")
      .orderBy("created", "desc")
      .onSnapshot((snapshot) => {
        setOrders(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            data: doc.data(),
          }))
        )
      })

    return () => unsubscribe()
  }, [user])

  return (
    <Layout>
      <section className={classes.container}>
        <div className={classes.orders__container}>
          <h2>Your Orders</h2>

          <div>
            {orders?.length === 0 && (
              <div style={{ padding: "20px" }}>
                You don't have any orders yet
              </div>
            )}
          </div>

          <div>
            {orders?.map((eachorder) => (
              <div key={eachorder.id }>
                <hr />
                <p>Order ID: {eachorder?.id}</p>

                {eachorder?.data?.basket?.map((order) => (
                  <ProductCard
                    key={order.id}
                    flex={true}
                    product={order}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default Order
