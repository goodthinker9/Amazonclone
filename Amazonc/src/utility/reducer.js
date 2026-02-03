import React from 'react';
import { Types } from './action.type';

export const initialState = {
    basket: [],
};
export const reducer = (state, action) => {
 switch (action.type) {
    case Types.ADD_TO_BASKET:
        return {
            ...state,
            basket: [...state.basket, action.item],
        };
    case Types.REMOVE_FROM_CART:
        const index = state.basket.findIndex(
            (basketItem) => basketItem.id === action.id
        );
        let newBasket = [...state.basket];
        newBasket.splice(index, 1);
        return {
            ...state,
            basket: newBasket,
        };
    case Types.UPDATE_CART_ITEM_QUANTITY:
        return {
            ...state,
            basket: state.basket.map((item) =>
                item.id === action.id
                    ? { ...item, quantity: action.quantity }
                    : item
            ),
        };
    case Types.CLEAR_CART:
        return {
            ...state,
            basket: [],
        };
    default:
        return state;
 }
};