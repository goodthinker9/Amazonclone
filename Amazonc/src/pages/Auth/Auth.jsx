import React from 'react'
import classes from './SignUp.module.css'
import { Link } from 'react-router-dom'
function Auth() {
  return (
    <section className={classes.login}>
        <Link>
         <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/960px-Amazon_logo.svg.png" alt="" />
        </Link>
        

        <div className={classes.login__container}>
            <h1>sign in</h1>
            <form action="">

                <div>
                    <label htmlFor="email">Email</label>
                    <input type="text" name="email" id="email" />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" id="password" />
                </div>
                <button type="submit">Sign In</button>
                <p>By signing-in you agree to Amazon's Conditions of Use & Sale. Please see our Privacy Notice, our Cookies Notice and our Interest-Based Ads Notice.</p>
                <Link to='/signup'>
                <button>Create your Amazon Account</button>
                </Link>
            </form>
        </div>
    </section>
   
  )
}

export default Auth