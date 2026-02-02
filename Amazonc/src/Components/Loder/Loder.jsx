import React from 'react'
import { FadeLoader } from 'react-spinners';
function Loder() {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '50vh',
      }}
    >
        <FadeLoader color="#36D7B7" />
    </div>
  )
}

export default Loder