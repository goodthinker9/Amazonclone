import React from "react";
import nuneral from 'numeral'
import numeral from "numeral";

const CurrencyFormat =({amount})=>{
    const formattedAmount=numeral(amount).format("$o,0.00")
    return <div>{formattedAmount}</div>
}

export default CurrencyFormat