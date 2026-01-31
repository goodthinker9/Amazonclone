import React from 'react'
import { IoMdMenu } from "react-icons/io";
import classes from './Heade.module.css'
function LowerHeader() {
  return (
    <div className={classes.lower__container}>
        <ul>
            <li>
                <IoMdMenu />
                <p>All</p>
            </li>
            <li>Today's Deals</li>
            <li>Customer service</li>
            <li>Registery</li>
            <li>Gift cards</li>
            <li>Sell</li>
        </ul>
    </div>
  )
}

export default LowerHeader