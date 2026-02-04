import React from 'react'
import classes from './SignUp.module.css'
import Layout from '../../Components/Layout/Layout'
function Signup() {
  return (
    <Layout>
        <div className={classes.signup_container}>
            <h2>Sign Up</h2>
        </div>
        <form action="">
            <div className={classes.input_group}></div>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required />
            <div className={classes.input_group}></div>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
            <div className={classes.input_group}></div>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" required />
            <button type="submit" className={classes.signup_button}>Sign Up</button>
        </form>
        
    </Layout>
   
  )
}

export default Signup