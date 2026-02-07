import React from 'react';
import { Types } from './action.type';

export const initialState = {
    basket: [],
    user: null,
};
export const reducer = (state, action) => {
 switch (action.type) {
    case Types.ADD_TO_BASKET:
        // return {
        //     ...state,
        //     basket: [...state.basket, action.item],
        // };
        const existingItem = state.basket.find((item) => item.id === action.item.id);
        if (!existingItem) {
            return {
                ...state,
                basket: [...state.basket,{...action.item,amount:1}]
            }; 
            }else{
               const updatedBasket=state.basket.map((item)=>
               item.id===action.item.id ? {...item,amount:item.amount + 1} : item
               );
                return {
                    ...state,
                    basket: updatedBasket
                }
            }
    case Types.REMOVE_FROM_BASKET:
        const index = state.basket.findIndex((item) => item.id === action.id);
        const newBaseket = [...state.basket];
        if (index >= 0) {
            if (newBaseket[index].amount > 1) {
                newBaseket[index] = { ...newBaseket[index], amount: newBaseket[index].amount - 1 };
            } else {
                newBaseket.splice(index, 1);
            }
            return {
                ...state,
                basket: newBaseket
            };
        }
         case Types.EMPTY_BASKET:
            return{
                ...state,
                basket:[]
            }
        case Types.SET_USER:
            return {
                ...state,
                user: action.user
            };
    default:
        return state;
 }
};