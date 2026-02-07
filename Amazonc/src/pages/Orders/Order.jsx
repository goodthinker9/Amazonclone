import React, { useContext, useEffect, useState } from 'react';
import Layout from '../../Components/Layout/Layout';
import { db } from '../../utility/firebase';
import { DataContext } from '../../Components/DataProvider/DataProvider';
import classes from './Order.module.css';
import ProductCard from '../../Components/Products/ProductCard';
import { collection, doc, onSnapshot, query, orderBy } from 'firebase/firestore';

function Order() {
  const [{ user }] = useContext(DataContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }

    // Reference to the user's orders
    const ordersRef = collection(doc(collection(db, "users"), user.uid), "orders");

    // Query orders by 'created' descending
    const q = query(ordersRef, orderBy("created", "desc"));

    // Listen to changes in real-time
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOrders(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          data: doc.data(),
        }))
      );
    });

    // Cleanup listener
    return () => unsubscribe();
  }, [user]);

  return (
    <Layout>
      <section className={classes.container}>
        <div className={classes.orders__container}>
          <h2>Your Orders</h2>

          {orders?.length === 0 && (
            <div style={{ padding: "20px" }}>
              You don't have any orders yet
            </div>
          )}

          <div>
            {orders?.map((eachOrder, i) => (
              <div key={i}>
                <hr />
               <div className={classes.order__header}>
                 <span className={classes.order__id}>Order ID: {eachOrder?.id}</span>
                <span className={classes.order__created}>
                    {new Date(eachOrder?.data?.created * 1000).toLocaleString()}
                 </span>
             </div>


                {eachOrder?.data?.basket?.map((order) => (
                  <ProductCard key={order.id} flex={true} product={order} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Order;
