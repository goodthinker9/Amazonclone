import React, { useContext } from 'react';
import Rating from '@mui/material/Rating';
import CurrencyFormat from '../CurrencyFormat/CurrencyFormat';
import classes from './Product.module.css';
import { Link } from 'react-router-dom';
import { DataContext } from '../DataProvider/DataProvider';
import { Types } from '../../utility/action.type';

function ProductCard({ product, flex, renderDescription,renderadd }) {
    const { image, title, id, rating = { rate: 0, count: 0 }, price, description } = product;

    const [state, dispatch] = useContext(DataContext);
    const addTocart = () => {
        dispatch({
            type: Types.ADD_TO_BASKET,
            item: {
                ...product,
                quantity: 1,
            },
        });
    };


    return (
        <div className={`${classes.card__container} ${flex ? classes.product__flexed : ''}`}>
            <Link to={`/products/${id}`}>
                <img src={image} alt={title} />
            </Link>
            <div>
                <h3>{title}</h3>
                {renderDescription && <div style={{maxWidth: "750px"}}>{description}</div>}
                <div className={classes.rating}>
                    <Rating value={rating?.rate || 0} precision={0.1} readOnly />
                    <small>{rating?.count || 0}</small>
                </div>
                <div>
                    <CurrencyFormat amount={price} />
                </div>

                {
                    renderadd &&<button className={classes.button} onClick={addTocart}>Add to cart</button>

                }
            </div>
        </div>
    );
} 

export default ProductCard;



// import React, { useContext } from "react";
// import Rating from "@mui/material/Rating";
// import CurrencyFormat from "../CurrencyFormat/CurrencyFormat";
// import classes from "./Product.module.css";
// import { Link } from "react-router-dom";
// import { DataContext } from "../DataProvider/DataProvider";
// import { Types } from "../../utility/action.type";

// function ProductCard({ product, flex, review }) {
//   const { image, title, id, rating = { rate: 0, count: 0 }, price, description } = product;
//   const [state, dispatch] = useContext(DataContext);

//   const addTocart = () => {
//     dispatch({ type: Types.ADD_TO_BASKET, item: { ...product, quantity: 1 } });
//   };

//   return (
//     <div
//       className={`${classes.card__container} 
//         ${flex ? classes.product__flexed : ""} 
//         ${review ? classes.review__card : ""}`}
//     >
//       <Link to={`/products/${id}`}>
//         <img src={image} alt={title} />
//       </Link>
//       <div>
//         <h3>{title}</h3>
//         {review && description && <div style={{ maxWidth: "750px" }}>{description}</div>}
//         <div className={classes.rating}>
//           <Rating value={rating?.rate || 0} precision={0.1} readOnly />
//           <small>{rating?.count || 0}</small>
//         </div>
//         <div>
//           <CurrencyFormat amount={price} />
//         </div>

//         {!review && (
//           <button className={classes.button} onClick={addTocart}>
//             Add to cart
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ProductCard;
