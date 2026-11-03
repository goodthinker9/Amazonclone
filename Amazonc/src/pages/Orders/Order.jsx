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
    const ordersRef = collection(doc(collection(db, 'users'), user.uid), 'orders');
    const q = query(ordersRef, orderBy('created', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOrders(snapshot.docs.map((doc) => ({ id: doc.id, data: doc.data() })));
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <Layout>
      <section className={classes.container}>
        <div className={classes.orders__container}>
          <h2>Your Orders</h2>

          {orders?.length === 0 && (
            <div style={{padding: '20px'}}>You don&apos;t have any orders yet.</div>
          )}

          <div className={classes.timeline}>
            {orders?.map((eachOrder, i) => (
              <div key={i} className={classes.order__entry}>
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
