// import React, { useContext, useState } from "react";
// import Layout from "../../Components/Layout/Layout";
// import classes from "./Payment.module.css";
// import { DataContext } from "../../Components/DataProvider/DataProvider";
// import ProductCard from "../../Components/Products/ProductCard";
// import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
// import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
// import { axiosInstance } from "../../Api/axios";
// import { ClipLoader } from "react-spinners";
// import { db } from "../../utility/firebase";
// import { doc, setDoc, collection } from "firebase/firestore";
// import { useNavigate } from "react-router-dom";
// import { Types } from "../../utility/action.type";

// function Payment() {
//   const [{ user, basket, flex },dispatch] = useContext(DataContext);

//   const stripe = useStripe();
//   const elements = useElements();
//   const navigate=useNavigate();

//   const [cardError, setCardError] = useState("");
//   const [processing, setProcessing] = useState(false);

//   const totalItem = basket?.reduce(
//     (amount, item) => amount + item.amount,
//     0
//   );

//   const total = basket?.reduce(
//     (amount, item) => amount + item.price * item.amount,
//     0
//   );

//   const handleChange = (e) => {
//     e?.error?.message ? setCardError(e.error.message) : setCardError("");
//   };

//   const handlePayment = async (e) => {
//     e.preventDefault();

//     if (!stripe || !elements) return;
//     if (!user) return alert("You must be logged in");

//     try {
//       setProcessing(true);

//       // 1️⃣ Create payment intent
//       const response = await axiosInstance({
//         method: "POST",
//         url: `/payments/create?total=${total * 100}`,
//       });

//       const clientSecret = response.data?.clientSecret;
//       if (!clientSecret) throw new Error("No client secret");

//       // 2️⃣ Confirm card payment
//       const { paymentIntent } = await stripe.confirmCardPayment(
//         clientSecret,
//         {
//           payment_method: {
//             card: elements.getElement(CardElement),
//           },
//         }
//       );

//       if (!paymentIntent) throw new Error("Payment failed");

//       // 3️⃣ Save order to Firestore (Firebase v9)
//       await setDoc(
//         doc(
//           collection(
//             doc(collection(db, "users"), user.uid),
//             "orders"
//           ),
//           paymentIntent.id
//         ),
//         {
//           basket: basket,
//           amount: paymentIntent.amount,
//           created: paymentIntent.created,
//         }
//       );
//       dispatch({type:Types.EMPTY_BASKET})


//       setProcessing(false);
//       alert("Payment successful ✅");
//        navigate("/orders",{state:{msg:"you have placed new orders"}})
//     } catch (error) {
//       console.error("Payment error:", error);
//       setProcessing(false);
//     }
//   };

//   return (
//     <Layout>
//       <div className={classes.payment__header}>
//         Checkout {totalItem} items
//       </div>

//       <section className={classes.payment}>
//         {/* Delivery Address */}
//         <div className={classes.flex}>
//           <h3>Delivery address</h3>
//           <div>
//             <div>{user?.email}</div>
//             <div>1234 React Street</div>
//             <div>Chicago</div>
//           </div>
//         </div>

//         <hr />

//         {/* Review Items */}
//         <div className={classes.flex}>
//           <h3>Review items</h3>card
//           <div className={classes.kalid}>
//             {basket?.map((item) => (
//               <ProductCard key={item.id} product={item} flex={flex} />
//             ))}
//           </div>
//         </div>

//         <hr />

//         {/* Payment Method */}
//         <div className={classes.flex}>
//           <h3>Payment method</h3>

//           <div className={classes.payment__card__container}>
//             <div className={classes.payment__details}>
//               <form onSubmit={handlePayment}>
//                 {cardError && (
//                   <small style={{ color: "red" }}>{cardError}</small>
//                 )}

//                 <CardElement onChange={handleChange} />

//                 <button type="submit" disabled={processing}>
//                   {processing ? (
//                     <div className={classes.loading}>
//                       <ClipLoader size={12} />
//                       <p>Please wait...</p>
//                     </div>
//                   ) : (
//                     "Pay Now"
//                   )}
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>

//         {/* Total */}
//         <div className={classes.payment__price}>
//           <span style={{ display: "flex", gap: "10px" }}>
//             <p>Total |</p>
//             <CurrencyFormat amount={total} />
//           </span>
//         </div>
//       </section>
//     </Layout>
//   );
// }

// export default Payment;

import React, { useContext, useState } from "react";
import Layout from "../../Components/Layout/Layout";
import classes from "./Payment.module.css";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import ProductCard from "../../Components/Products/ProductCard";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import { axiosInstance } from "../../Api/axios";
import { ClipLoader } from "react-spinners";
import { db } from "../../utility/firebase";
import { doc, setDoc, collection } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { Types } from "../../utility/action.type";

function Payment() {
  const [{ user, basket }, dispatch] = useContext(DataContext);

  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [cardError, setCardError] = useState("");
  const [processing, setProcessing] = useState(false);

  const totalItem = basket?.reduce((amount, item) => amount + item.amount, 0);
  const total = basket?.reduce((amount, item) => amount + item.price * item.amount, 0);

  const handleChange = (e) => {
    setCardError(e?.error?.message || "");
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    if (!user) return alert("You must be logged in");

    try {
      setProcessing(true);

      // 1️⃣ Create payment intent
      const response = await axiosInstance({
        method: "POST",
        url: `/payments/create?total=${total * 100}`,
      });
      const clientSecret = response.data?.clientSecret;
      if (!clientSecret) throw new Error("No client secret");

      // 2️⃣ Confirm card payment
      const { paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (!paymentIntent) throw new Error("Payment failed");

      // 3️⃣ Save order to Firestore
      await setDoc(
        doc(collection(doc(collection(db, "users"), user.uid), "orders"), paymentIntent.id),
        {
          basket: basket,
          amount: paymentIntent.amount,
          created: paymentIntent.created,
        }
      );

      // 4️⃣ Clear basket
      dispatch({ type: Types.EMPTY_BASKET });

      setProcessing(false);
      alert("Payment successful ✅");
      navigate("/orders", { state: { msg: "You have placed a new order" } });
    } catch (error) {
      console.error("Payment error:", error);
      setProcessing(false);
    }
  };

  return (
    <Layout>
      <div className={classes.payment__header}>Checkout {totalItem} items</div>

      <section className={classes.payment}>
        {/* Delivery Address */}
        <div className={classes.flex}>
          <h3>Delivery address</h3>
          <div>
            <div>{user?.email}</div>
            <div>1234 React Street</div>
            <div>Chicago</div>
          </div>
        </div>

        <hr />

        {/* Review Items */}
        <div className={classes.flex}>
          <h3>Review items</h3>
          <div className={classes.kalid}>
            {basket?.map((item) => (
              <ProductCard key={item.id} product={item} review={true} />
            ))}
          </div>
        </div>

        <hr />

        {/* Payment Method */}
        <div className={classes.flex}>
          <h3>Payment method</h3>
          <div className={classes.payment__card__container}>
            <div className={classes.payment__details}>
              <form onSubmit={handlePayment}>
                {cardError && <small style={{ color: "red" }}>{cardError}</small>}
                <CardElement onChange={handleChange} />
                <button type="submit" disabled={processing}>
                  {processing ? (
                    <div className={classes.loading}>
                      <ClipLoader size={12} />
                      <p>Please wait...</p>
                    </div>
                  ) : (
                    "Pay Now"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Total */}
        <div className={classes.payment__price}>
          <span style={{ display: "flex", gap: "10px" }}>
            <p>Total |</p>
            <CurrencyFormat amount={total} />
          </span>
        </div>
      </section>
    </Layout>
  );
}

export default Payment;
