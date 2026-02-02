import React from 'react';
import Rating from '@mui/material/Rating';
import CurrencyFormat from '../CurrencyFormat/CurrencyFormat';
import classes from './Product.module.css';
import { Link } from 'react-router-dom';

function ProductCard({ product, flex, renderDescription }) {
    const { image, title, id, rating = { rate: 0, count: 0 }, price, description } = product;

    console.log('product:', product);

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
                <button className={classes.button}>Add to cart</button>
            </div>
        </div>
    );
} 

export default ProductCard;
